# Variante C: echte Sprecher, NUR schneller/langsamer abgespielt - keine Verformung
# Stand der Auswahl A/B/C (2026-12-22). Pfade zeigen auf den Arbeitsordner der Sitzung; faellt weg, wenn C nicht gewaehlt wird.
import sys,re,io,wave,base64,subprocess
B='/tmp/claude-0/s/728447074664/scratchpad/asr';sys.path.insert(0,B+'/py')
import json,numpy as np,onnxruntime as ort
from scipy.signal import resample
src=open('/home/user/iryogameshows.github.io/tools/jury3d/stimmen-bau.py').read();M=B
exec(src[src.index('class Tts'):src.index('T = Tts')]);T=Tts('vits-piper-de_DE-thorsten_emotional-medium','de_DE-thorsten_emotional-medium');K=Tts('vits-piper-de_DE-kerstin-low','de_DE-kerstin-low')
exec(src[src.index('AMUSED,'):src.index('FIG = {')])
aus={}
for n,(wer,ipa,em,te,mx,mel,ki) in WORTE.items():
    G=K if wer=='oma' else T;f={'kroko':.74,'oma':1.42,'koenig':1.6}[wer]; best=None
    for v in range(4):
        y=G.sag(ipa,em[v%len(em)],te/f*(1+.06*v)).astype(float);y=resample(y,int(len(y)*24000/G.sr/f))
        h=np.sqrt(np.convolve(y**2,np.ones(240)/240,'same'));i=np.flatnonzero(h>h.max()*.04);y=y[max(0,i[0]-100):i[-1]+500];y[-300:]*=np.linspace(1,0,300);d=len(y)/24000
        w=-max(0,d-mx)-max(0,.18-d)
        if best is None or w>best[0]:best=(w,y,d)
    y=best[1];y=.85*y/abs(y).max();b=io.BytesIO();W=wave.open(b,'wb');W.setnchannels(1);W.setsampwidth(2);W.setframerate(24000);W.writeframes((y*32000).astype('<i2').tobytes());W.close()
    print(n,round(best[2],2),end='; ')
    aus[n]=base64.b64encode(subprocess.run(['ffmpeg','-v','error','-i','-','-b:a','64k','-f','mp3','-'],input=b.getvalue(),capture_output=True,check=True).stdout).decode()
open('/home/user/iryogameshows.github.io/tools/jury3d/stimmen-c.mjs','w').write('export const STIMMEN = '+json.dumps(aus)+';')
