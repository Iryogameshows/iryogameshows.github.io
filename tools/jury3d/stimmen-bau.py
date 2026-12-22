"""Baut das Gebrabbel der Puppen und schreibt es als stimmen.mjs (mp3 in base64).

  python3 stimmen-bau.py <Ordner mit den Piper-Modellen> <ziel.mjs>
  braucht: onnxruntime numpy scipy pyworld, ffmpeg

Warum so: rein gerechnete Stimmen (Kamm, Formantsynthese) klangen generisch und bei
allen dreien gleich. David will Gebrabbel, aber jede Figur unverwechselbar. Deshalb
sprechen hier zwei echte CC0-Stimmen (Thorsten-Voice "emotional", Kerstin; Piper-Modelle
von github.com/k2-fsa/sherpa-onnx, tts-models) erfundene Silben - jede Figur hat ihre
eigenen Laute - und werden dann verformt:
  Kroko   Rachenlaute (gr, kn, ok); ein Drittel tiefer, grosser Rachen, knarzt
  Oma     Zischlaute (s, ts, pf); enger, zittert, das Gebiss pfeift bei jedem davon
  Koenig  Jodelvokale (ju, ho, ue); Ausgangsstimme "betrunken", kippt nach oben, hickst
Die Silben zaehlen die Punkte mit: zwei bei der 2, fuenf bei der 5, nur Luft bei der 0."""
import sys, os, io, wave, base64, subprocess, json
if os.environ.get('PY'): sys.path.insert(0, os.environ['PY'])
import numpy as np, pyworld as pw, onnxruntime as ort
from scipy.signal import resample_poly, butter, sosfilt, sosfiltfilt
M, ZIEL = sys.argv[1], sys.argv[2]; SR = 24000; rng = np.random.default_rng(4)
# Piper-Modell direkt rechnen: die Laute stehen als Lautschrift hier, ein Woerterbuch braucht es nicht
class Tts:
    def __init__(s, d, n): p = f'{M}/{d}/{n}.onnx'; s.n = ort.InferenceSession(p); s.c = json.load(open(p + '.json')); s.sr = s.c['audio']['sample_rate']; s.k = [i.name for i in s.n.get_inputs()]
    def sag(s, ipa, sid, tempo):
        m = s.c['phoneme_id_map']; i = [*m['^'], *m['_']]; [i.extend([*m[z], *m['_']]) for z in ipa]; i += m['$']; e = {'input': np.array([i], np.int64), 'input_lengths': np.array([len(i)], np.int64), 'scales': np.array([.75, 1 / tempo, .9], np.float32)}
        if 'sid' in s.k: e['sid'] = np.array([sid], np.int64)
        return s.n.run(None, e)[0].squeeze()
T = Tts('vits-piper-de_DE-thorsten_emotional-medium', 'de_DE-thorsten_emotional-medium'); K = Tts('vits-piper-de_DE-kerstin-low', 'de_DE-kerstin-low')
AMUSED, ANGRY, DISGUST, DRUNK, NEUTRAL, SLEEPY, SURPRISED = range(7)
# name: (Figur, Lautschrift, Stimmungen, Tempo, laengste Dauer, Melodie Anfang/Mitte/Ende, kippt)
WORTE = {
 'ruhe': ('kroko', 'ɡɾʊmf ɡɾˈʊm!', [ANGRY], 1, .7, (1, 1.1, .8), 0), 'zwei': ('kroko', 'ɡnˈɔɾts ɡˈɔk.', [ANGRY, DISGUST], .95, .75, (1.1, .95, .7), 0), 'fuenf': ('kroko', 'ɡɾɔ kɔ ɡɾa kɔ ɡɾˈɔk.', [ANGRY, NEUTRAL], 1.1, 1.05, (.9, 1.1, .75), 0),
 'schreck': ('kroko', 'ɡɾˈuːk!', [SURPRISED], 1, .5, (1.1, 1.5, 1.6), 0), 'boah': ('kroko', 'bɾɔ ɔvˈaːk!', [SURPRISED, DISGUST], 1.05, .7, (1, 1.35, .8), 0), 'tja': ('kroko', 'ɡnɔ kˈoːɾ.', [NEUTRAL, DISGUST], .95, .65, (1, .9, .62), 0), 'murmel': ('kroko', 'ɡʊɾ kɔ ɡʊɾ ɡɔk.', [NEUTRAL, SLEEPY], 1.05, .85, (.85, .95, .8), 0),
 'lies': ('oma', 'zɪs ziː tsˈɪsəl.', [0], 1.05, .85, (1, 1.12, .82), 0), 'null': ('oma', 'pfˈɪs.', [0], 1, .85, (1, .95, .6), 0), 'null2': ('oma', 'tsˈɪs!', [0], 1.05, .36, (1.15, 1.25, 1.1), 0), 'na': ('oma', 'zizˈiː?', [0], 1.05, .5, (.9, 1, 1.4), 0), 'zack': ('oma', 'tsˈaːts!', [0], 1, .5, (1.1, 1.35, 1.2), 0),
 'hallo': ('koenig', 'hʊ lʊ lˈyː!', [DRUNK, AMUSED], 1, .8, (.8, 1.4, 1.2), 1), 'huch': ('koenig', 'hˈyːp!', [SURPRISED, DRUNK], 1, .45, (1.2, 1.8, 1.9), 0), 'oh': ('koenig', 'ɔ jˈɔɪ!', [SURPRISED, DRUNK], 1.05, .55, (1, 1.6, 1), 0), 'ohoh': ('koenig', 'ɔ jɔ jˈɔɪ.', [DRUNK, NEUTRAL], 1, .85, (1.35, 1.1, .75), 0),
 'drei1': ('koenig', 'jˈʊp!', [DRUNK, AMUSED], 1, .42, (.9, 1.2, 1.1), 0), 'drei2': ('koenig', 'jɔ hˈoː!', [DRUNK, AMUSED], 1.1, .55, (1, 1.55, 1.3), 0), 'drei3': ('koenig', 'jʊ bi dyː lˈyː!', [DRUNK, AMUSED], 1, .95, (1.05, 1.7, 1.6), 1), 'hicks': ('koenig', 'hˈɪk!', [DRUNK, SURPRISED], 1.3, .24, (1, 2, 2.9), 0),
}
FIG = {'kroko': (.66, .80), 'oma': (1.22, 1.13), 'koenig': (1.08, .95)}   # Tonhoehe, Rachen (kleiner = groesser)
def verforme(x, sr, wer, mel, kippt, luft=0):
    x = resample_poly(x.astype(np.float64), SR, sr); f0, t = pw.harvest(x, SR, f0_floor=60, f0_ceil=520, frame_period=5.0); sp = pw.cheaptrick(x, f0, t, SR); ap = pw.d4c(x, f0, t, SR); n = len(f0); q = np.linspace(0, 1, n); fh, ra = FIG[wer]
    st = f0 > 0; m = np.median(f0[st]) if st.any() else 150; ziel = fh * m * (np.where(st, f0, m) / m) ** (1.5 if wer == 'koenig' else .8) * np.interp(q, [0, .5, 1], mel)
    if wer == 'oma': ziel *= 1 + .03 * np.sin(2 * np.pi * 5.6 * t)
    if kippt and st.any(): i = np.flatnonzero(st); a = i[int(len(i) * .45)]; b = i[min(len(i) - 1, int(len(i) * .72))]; ziel[a:b] *= 1.75
    ziel = np.where(st, ziel, 0); B = sp.shape[1]; k = np.arange(B); sp = np.stack([np.exp(np.interp(k / ra, k, np.log(z + 1e-14))) for z in sp]); ap = np.stack([np.interp(k / ra, k, z) for z in ap])
    y = pw.synthesize(ziel, sp.copy(order='C'), np.clip(ap, 0, 1).copy(order='C'), SR, 5.0); N = len(y); zs = np.arange(N) / SR; f = np.interp(zs, t, np.where(st, ziel, 0))
    if wer == 'kroko': ph = np.cumsum(np.where(f > 0, f, 60)) / SR; y *= 1 - .5 * (.5 + .5 * np.cos(np.pi * ph)) ** 2 * (f > 0); y += .12 * np.tanh(6 * y) * np.abs(y).max()
    if wer == 'oma': hf = sosfilt(butter(4, 4200, 'high', fs=SR, output='sos'), y); e = np.sqrt(np.maximum(0, sosfiltfilt(butter(2, 30, fs=SR, output='sos'), hf ** 2))) * (f < 40); e *= .45 * np.abs(y).max() / (e.max() + 1e-9); y = y - .5 * hf * (f < 40) + e * np.sin(2 * np.pi * np.cumsum(3150 + 330 * np.sin(2 * np.pi * 6 * zs)) / SR)
    if luft: q2 = np.linspace(0, 1, int(luft * SR)); g = np.sin(np.pi * q2 ** .5) ** 1.3 * np.abs(y).max(); r = rng.normal(size=len(q2)); r = sosfilt(butter(2, [2200, 5200], 'band', fs=SR, output='sos'), r); y = np.concatenate([y[:-int(.05 * SR)], g * (.5 * np.sin(2 * np.pi * np.cumsum(3500 - 1500 * q2 + 160 * np.sin(2 * np.pi * 7 * q2 * luft)) / SR) + .22 * r)])
    if wer == 'koenig': y = np.tanh(2.1 * y / (np.abs(y).max() + 1e-9))
    h = np.sqrt(np.convolve(y ** 2, np.ones(240) / 240, 'same')); i = np.flatnonzero(h > h.max() * .035); y = y[max(0, i[0] - 120):i[-1] + 480]; a = min(100, len(y) // 4); y[:a] *= np.linspace(0, 1, a); y[-400:] *= np.linspace(1, 0, 400)
    return .85 * y / np.abs(y).max()
aus = {}
for name, (wer, ipa, em, tempo, maxd, mel, kippt) in WORTE.items():
    best = None  # aus sechs Lesungen die lebendigste, die in die Zeit passt
    for v in range(6):
        G = K if wer == 'oma' else T
        try: y = verforme(G.sag(ipa, em[v % len(em)], tempo * (1 + .06 * (v % 3))), G.sr, wer, mel, kippt, .5 if name == 'null' else 0)
        except Exception as f: print(name, f); continue
        d = len(y) / SR; h = np.abs(y).reshape(-1)[:len(y) // 480 * 480].reshape(-1, 480).max(1); wert = np.std(h) + np.mean(h) - 4 * max(0, d - maxd) - (1 if d < .1 else 0)
        if best is None or wert > best[0]: best = (wert, y, d)
    _, y, d = best; print(f'{name:8} {wer:7} {d:.2f}s (hoechstens {maxd})'); b = io.BytesIO(); W = wave.open(b, 'wb'); W.setnchannels(1); W.setsampwidth(2); W.setframerate(SR); W.writeframes((y * 32000).astype('<i2').tobytes()); W.close()
    if os.environ.get('HOER'): open(f"{os.environ['HOER']}/{name}.wav", 'wb').write(b.getvalue())
    aus[name] = base64.b64encode(subprocess.run(['ffmpeg', '-v', 'error', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '64k', '-f', 'mp3', '-'], input=b.getvalue(), capture_output=True, check=True).stdout).decode()
open(ZIEL, 'w').write('/* Erzeugt von stimmen-bau.py - nicht von Hand aendern. Gebrabbel der Puppen als mp3 (base64).\n   Rohstimmen: Thorsten-Voice und Kerstin, beide CC0. */\nexport const STIMMEN = {\n' + ''.join(f"  {k}: '{v}',\n" for k, v in aus.items()) + '};\n'); print('Groesse', os.path.getsize(ZIEL))
