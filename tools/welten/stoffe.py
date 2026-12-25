"""Stoffe der Spielwelten (js/spielwelt.js): Papier, Karton, Holz, Schiefer, Leinen, Stahl, Messing, Akte.

Gerechnet statt geladen, damit nichts von fremden Servern kommt. Jeder Stoff ist ein Hoehenbild, das von oben links
beleuchtet wird; das Rauschen entsteht im Frequenzraum und ist deshalb an den Raendern nahtlos.
Aufruf:  python tools/welten/stoffe.py      -> assets/welten/<name>.webp   (braucht numpy, Pillow)
Nach einer Aenderung die Bilder mit committen, die Seite hat keinen Build-Schritt.
"""
import os
import numpy as np
from PIL import Image

ZIEL = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'assets', 'welten')
Z = np.random.default_rng(24)


def rauschen(h, b, fein, grob, steil=1.0, quer=1.0):
    """Nahtloses Rauschen, Wellenlaengen von `fein` bis `grob` Bildpunkten; quer > 1 zieht es in die Breite."""
    fy, fx = np.fft.fftfreq(h)[:, None], np.fft.fftfreq(b)[None, :] * quer
    f = np.hypot(fx, fy)
    band = np.where((f > 1 / grob) & (f < 1 / fein), 1 / np.maximum(f, 1e-6) ** steil, 0)
    n = np.fft.ifft2(np.fft.fft2(Z.standard_normal((h, b))) * band).real
    return n / (n.std() + 1e-9)


def licht(hoehe, staerke):
    """Streiflicht von oben links auf ein Hoehenbild, Mittel 0."""
    dx = np.roll(hoehe, -1, 1) - np.roll(hoehe, 1, 1)
    dy = np.roll(hoehe, -1, 0) - np.roll(hoehe, 1, 0)
    return -(dx * .6 + dy * .8) * staerke


def fasern(h, b, anzahl, laenge):
    """Kurze gebogene Fasern, nahtlos umlaufend."""
    m = np.zeros((h, b))
    for _ in range(anzahl):
        x, y, w = Z.uniform(0, b), Z.uniform(0, h), Z.uniform(0, 2 * np.pi)
        k, s = Z.uniform(-.09, .09), Z.uniform(-1, 1)
        for _ in range(int(Z.uniform(.4, 1) * laenge)):
            m[int(y) % h, int(x) % b] += s
            x += np.cos(w); y += np.sin(w); w += k
    return m


def speichern(name, farbe, hell, q=88):
    """farbe: RGB 0..255, hell: Abweichung je Bildpunkt (h, b) oder (h, b, 3) in Stufen."""
    if hell.ndim == 2:
        hell = hell[..., None]
    bild = np.clip(np.array(farbe, float)[None, None, :] + hell, 0, 255).astype('uint8')
    pfad = os.path.join(ZIEL, name + '.webp')
    Image.fromarray(bild).save(pfad, quality=q, method=6)
    print(f'{name:10s} {bild.shape[1]}x{bild.shape[0]}  {os.path.getsize(pfad) / 1024:.0f} KB')


def papier():
    h = b = 512
    knitter = np.abs(rauschen(h, b, 40, 400, 1.6))          # Falten: Betrag gibt scharfe Grate
    return licht(knitter, 60) + rauschen(h, b, 1.8, 6, .6) * 2.6 + fasern(h, b, 420, 26) * 5 + rauschen(h, b, 90, 500, 1.4) * 3


def main():
    os.makedirs(ZIEL, exist_ok=True)
    speichern('papier', (240, 235, 222), papier())

    h, b = 512, 512
    welle = np.sin(np.arange(b) / b * 2 * np.pi * 42)[None, :] * 3.4                        # Wellpappe drueckt sich durch
    speichern('karton', (190, 148, 100), welle + fasern(h, b, 1500, 22) * 9 + rauschen(h, b, 2, 9) * 3.2
              + rauschen(h, b, 60, 500, 1.4) * 5)

    speichern('akte', (214, 184, 130), fasern(h, b, 1100, 30) * 7 + rauschen(h, b, 2, 6) * 2 + rauschen(h, b, 80, 500, 1.5) * 4
              + licht(rauschen(h, b, 30, 300, 1.7), 34))

    # Nussbaum: Jahresringe als verzerrte Streifen, darauf feine Poren in Faserrichtung
    h, b = 512, 1024
    zug = rauschen(h, b, 60, 700, 1.8, 6)
    y = np.arange(h)[:, None] / h * 2 * np.pi
    ringe = np.sin(y * 9 + zug * 2.4) * .6 + np.sin(y * 23 + zug * 4.1) * .4
    poren = rauschen(h, b, 1.6, 9, .6, 22)
    t = ringe * 9 + poren * 6 + rauschen(h, b, 50, 500, 1.3, 4) * 6
    speichern('holz', (92, 58, 36), np.dstack([t * 1.15, t * .85, t * .62]), 74)

    # Schultafel: gruenschwarz, halb weggewischte Kreide in grossen Boegen
    h, b = 512, 1024
    wisch = np.maximum(0, rauschen(h, b, 14, 420, 1.35, .32)) * np.maximum(0, rauschen(h, b, 160, 900, 1.5))
    speichern('schiefer', (39, 56, 50), wisch * 11 + rauschen(h, b, 2, 5) * 2.4 + rauschen(h, b, 100, 700, 1.5) * 2.4, 86)

    # Leinenpraegung wie auf Spielkarten
    h = b = 384
    k = 2 * np.pi * 96 / b
    yy, xx = np.mgrid[0:h, 0:b]
    web = np.where((xx // 2 + yy // 2) % 2, np.sin(yy * k), np.sin(xx * k))
    speichern('leinen', (238, 232, 216), web * 6 + rauschen(h, b, 2, 8) * 1.8 + rauschen(h, b, 60, 380, 1.4) * 2.2)

    # Gebuerstetes Metall: sehr lange, sehr feine Riefen
    h, b = 512, 1024
    riefen = rauschen(h, b, 1.4, 60, .35, 90) * 5 + rauschen(h, b, 1.5, 5, .4, 30) * 2.4
    speichern('stahl', (74, 80, 88), riefen, 74)
    speichern('messing', (186, 146, 74), np.dstack([riefen * 1.2, riefen * 1.05, riefen * .7])
              + rauschen(h, b, 80, 700, 1.4)[..., None] * 5, 74)


if __name__ == '__main__':
    main()
