# Lav lydfiler til alle enheder. Brug: lav.py enheder.json lyd-mappe
import json, sys, os, hashlib, subprocess, wave, warnings
warnings.filterwarnings('ignore')
from piper import PiperVoice
from piper.config import SynthesisConfig
enh = json.load(open(sys.argv[1])); ud = sys.argv[2]; os.makedirs(ud, exist_ok=True)
v = PiperVoice.load('/tmp/piper/da.onnx'); cfg = SynthesisConfig(length_scale=1.15)
kort = {}; nye = 0
for e in enh:
    fid = hashlib.sha1(e['k'].encode()).hexdigest()[:10]
    kort[e['k']] = fid
    mp3 = os.path.join(ud, fid + '.mp3')
    if os.path.exists(mp3): continue
    tekst = e['t']
    with wave.open('/tmp/piper/tmp.wav', 'wb') as w: v.synthesize_wav(tekst, w, syn_config=cfg)
    f = 'silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,adelay=20,apad=pad_dur=0.03'
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i','/tmp/piper/tmp.wav','-af',f,'-ac','1','-ar','22050','-b:a','40k',mp3], check=True)
    nye += 1
# Fjern filer, der ikke bruges mere.
brugt = set(kort.values())
for f in os.listdir(ud):
    if f.endswith('.mp3') and f[:-4] not in brugt: os.remove(os.path.join(ud, f))
mx = max(len(k.split(' ')) for k in kort)
json.dump({'v': 1, 'max': mx, 'k': kort}, open(os.path.join(ud, 'lyd.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
print('enheder', len(kort), 'nye', nye, 'max', mx)
