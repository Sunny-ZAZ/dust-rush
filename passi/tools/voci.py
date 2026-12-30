# voci inglesi (Kokoro): python voci.py CARTELLA_MODELLO battute.json USCITA
import sys,json,os,subprocess,numpy as np
from kokoro_onnx import Kokoro
D,J,O=sys.argv[1:4];k=Kokoro(D+'/kokoro-v1.0.onnx',D+'/voices-v1.0.bin');V={'io':('am_puck',1.06,1.0),'lei':('af_bella',1.08,1.02),'mamma':('af_nicole' if 0 else 'bf_emma',.98,.97)}
B=json.load(open(J));P=O+'/durate.json';R=json.load(open(P)) if os.path.exists(P) else {}
for i,(c,t) in B.items():
    f=f'{O}/{i}.mp3'
    if os.path.exists(f):continue
    v,s,p=V[c];x,sr=k.create(t,voice=v,speed=s/p,lang='en-us');w=np.where(np.abs(x)>.01)[0];x=x[max(0,w[0]-500):w[-1]+2500];subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(int(sr*p)),'-ac','1','-i','-','-af','loudnorm=I=-16:TP=-1.5,aresample=44100','-b:a','80k',f],input=x.astype('<f4').tobytes());R[i]=round(len(x)/sr/p,2)
json.dump(R,open(P,'w'));print(len(R),R)
