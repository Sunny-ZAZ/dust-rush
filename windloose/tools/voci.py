# python3 -I tools/voci.py MODELLO elenco.json USCITA parte parti
import re,sherpa_onnx,json,sys,os,subprocess,numpy as np
D,J,O,k,n=sys.argv[1:4]+[int(x) for x in sys.argv[4:6]]
c=sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(kokoro=sherpa_onnx.OfflineTtsKokoroModelConfig(model=D+'/model.onnx',voices=D+'/voices.bin',tokens=D+'/tokens.txt',data_dir=D+'/espeak-ng-data',dict_dir=D+'/dict',lexicon=os.path.abspath(os.path.dirname(__file__))+'/lessico.txt,'+D+'/lexicon-us-en.txt'),num_threads=1))
t=sherpa_onnx.OfflineTts(c)
import shutil
try: F=shutil.which('ffmpeg') or __import__('imageio_ffmpeg').get_ffmpeg_exe()
except Exception: F='ffmpeg'
for i,r in enumerate(json.load(open(J))):
    if i%n!=k or r.get('b',0)!=(int(sys.argv[6]) if len(sys.argv)>6 else 0): continue
    p=os.path.join(O,r['f']+'.mp3')
    if os.path.exists(p): continue
    g=t.generate(re.sub(r'(?<=[.,!?a-z])’(?=$|[\s.,?!])','',r['t'].replace('‘','').replace('“','').replace('”','')).replace('’',"'").replace('…','... '),sid=r['sid'],speed=r['sp']/r['pi']);x=np.array(g.samples,dtype=np.float32);sr=g.sample_rate
    w=np.where(np.abs(x)>.01)[0]
    if len(w): x=x[max(0,w[0]-600):w[-1]+3000]
    # tono: si ricampiona, la durata è già compensata dalla velocità
    q=subprocess.run([F,'-v','error','-y','-f','f32le','-ar',str(int(sr*r['pi'])),'-ac','1','-i','-','-af','highpass=f=70,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,loudnorm=I=-16:TP=-1.5,aresample=32000','-ac','1','-b:a','56k',p],input=x.tobytes())
    if q.returncode: print('ERR',r['f'])
print('fatto',k)
