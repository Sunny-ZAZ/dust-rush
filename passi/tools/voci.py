# voci inglesi (Kokoro): python voci.py CARTELLA_MODELLO battute.json USCITA [parte parti]
import sys,json,os,subprocess,numpy as np,onnxruntime as rt
from kokoro_onnx import Kokoro
D,J,O=sys.argv[1:4];a,n=map(int,sys.argv[4:6]) if len(sys.argv)>5 else (0,1);o=rt.SessionOptions();o.intra_op_num_threads=1;o.inter_op_num_threads=1
k=Kokoro.from_session(rt.InferenceSession(D+'/kokoro-v1.0.onnx',o),D+'/voices-v1.0.bin')
# voce, velocita', altezza
V={'io':('am_puck',1.06,1.0),'lei':('af_sky',1.05,1.0),'bimbo':('af_sky',1.0,1.17),'lui':('am_michael',1.05,1.0),'mamma':('bf_emma',.98,.97),'madre':('bf_emma',.98,.97),'aera':('af_bella',1.08,1.02),'kaya':('af_heart',1.05,1.0),'mirel':('bf_isabella',.98,.97),'juno':('af_nova',1.14,1.03),'sena':('af_sarah',.97,1.03),'theo':('am_adam',1.05,1.0),'prof':('bf_alice',.96,.95),'elda':('af_nicole',.98,.95),'bruno':('bm_george',.93,.92),'iris':('af_kore',1.0,.97),'lena':('af_jessica',1.06,1.02),'bea':('af_alloy',1.08,1.02),'rox':('af_river',1.02,.95),'tilde':('bf_lily',1.12,1.05),'gent':('af_aoede',1.0,1.0),'prem':('bf_emma',1.08,1.05),'buffa':('af_nova',1.14,1.06),'sbad':('af_jessica',.98,1.0),'alte':('bf_isabella',.94,.95),'prep':('af_kore',1.02,.95),'curi':('bf_lily',1.12,1.03),'sere':('af_sarah',.90,.98),'voce':('am_eric',1.0,1.0)}
B=json.load(open(J));P=O+(f'/durate{a}.json' if n>1 else '/durate.json');R=json.load(open(P)) if os.path.exists(P) else {}
for i,(c,t) in list(B.items())[a::n]:
    f=f'{O}/{i}.mp3'
    if os.path.exists(f) and i in R:continue
    v,s,p=V[c];x,sr=k.create(t,voice=v,speed=s/p,lang='en-us');w=np.where(np.abs(x)>.01)[0];x=x[max(0,w[0]-500):w[-1]+2500];subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(int(sr*p)),'-ac','1','-i','-','-af','loudnorm=I=-16:TP=-1.5,aresample=24000','-b:a','48k',f],input=x.astype('<f4').tobytes(),check=True);R[i]=round(len(x)/sr/p,2);json.dump(R,open(P,'w'))
print(len(R))
