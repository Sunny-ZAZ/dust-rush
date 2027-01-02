# voci che recitano (Chatterbox Turbo, MIT): python recita.py MODELLO copione.json USCITA VOCI [parte parti]
# copione: {id:[chi, testo con etichette, caldo]}  caldo = quanto osa (0.6 calma .. 1.0 sopra le righe)
import sys,json,os,glob,subprocess,time,numpy as np,onnxruntime as rt
from tokenizers import Tokenizer
import soundfile as sf
M,J,O,VO=sys.argv[1:5];a,n=map(int,sys.argv[5:7]) if len(sys.argv)>6 else (0,1);TH=int(os.environ.get('TH',1));DEC=os.environ.get('DEC','')
def ses(f):
    o=rt.SessionOptions();o.intra_op_num_threads=TH;o.inter_op_num_threads=1;return rt.InferenceSession(f'{M}/onnx/{f}.onnx',o,providers=['CPUExecutionProvider'])
emb=ses('embed_tokens');lm=ses('language_model_q4');dec=ses('conditional_decoder'+DEC);tk=Tokenizer.from_file(M+'/tokenizer.json')
KV=[(i.name,np.float16 if 'float16' in i.type else np.float32) for i in lm.get_inputs() if 'past_key' in i.name];SR=24000
def cond(w):
    f=f'{VO}/{w}.npz'
    if not os.path.exists(f):
        x,sr=sf.read(f'{VO}/{w}.wav',dtype='float32');assert sr==SR;e=ses('speech_encoder');r=e.run(None,{'audio_values':x[None]});np.savez(f,*r);del e
    z=np.load(f);return [z[k] for k in z.files]
C={}
def genera(w,t,caldo=.8,seme=0):
    rg=np.random.default_rng(seme);c=C.get(w) or C.setdefault(w,cond(w));ids=np.array([tk.encode(t).ids],np.int64);x=np.concatenate((c[0],emb.run(None,{'input_ids':ids})[0]),1)
    P={k:np.zeros((1,16,0,64),d) for k,d in KV};L=x.shape[1];pos=np.arange(L)[None];G=[6561];mx=int(60+len(t)*3.2)
    for i in range(mx):
        r=lm.run(None,dict(inputs_embeds=x,attention_mask=np.ones((1,L),np.int64),position_ids=pos,**P));l=r[0][0,-1].astype(np.float64);g=np.unique(G);s=l[g];l[g]=np.where(s<0,s*1.2,s/1.2)
        l/=caldo;k=np.argsort(-l)[:600];p=np.exp(l[k]-l[k[0]]);p/=p.sum();q=np.cumsum(p);m=max(1,int(np.searchsorted(q,.95))+1);p=p[:m]/p[:m].sum();y=int(rg.choice(k[:m],p=p))
        if y==6562:break
        G.append(y);x=emb.run(None,{'input_ids':np.array([[y]],np.int64)})[0];L+=1;pos=np.array([[L-1]])
        for (kk,_),v in zip(KV,r[1:]):P[kk]=v
    finito=i<mx-1;S=np.array([[z for z in G[1:] if z<6561]+[4299]*3],np.int64);w_=dec.run(None,dict(speech_tokens=np.concatenate((c[1],S),1),speaker_embeddings=c[2],speaker_features=c[3]))[0].squeeze();return w_.astype(np.float32),finito
def naturale(x,t):
    """quanto somiglia a una risata vera: 2-7 colpetti ravvicinati (circa cinque al secondo), irregolari, che si spengono"""
    d=len(x)/SR;e=np.sqrt(np.convolve(x*x,np.ones(960)/960,'same'))[::240];M=e.max()+1e-9;pk=[i for i in range(2,len(e)-2) if e[i]==e[max(0,i-6):i+7].max() and e[i]>.18*M];g=np.diff(pk)/100
    a,b=(.75,1.7) if 'laugh' in t else (.45,1.05);v=-4*max(0,a-d,d-b)
    if len(pk)<2:return v-3
    v+=1.5*np.mean((g>.11)&(g<.30))-1.2*(g.max()>.45);v+=.8*min(1,max(0,(e[pk[0]]+e[pk[1]])/2-e[pk[-1]])/M*2)
    if len(g)>2:v-=1.0*(g.std()/g.mean()<.06)
    return v-.5*(len(pk)>8)
def rifila(x):
    e=np.sqrt(np.convolve(x*x,np.ones(480)/480,'same'));w=np.where(e>.006)[0]
    return x[max(0,w[0]-700):w[-1]+2400] if len(w) else x
if __name__=='__main__':
    B=json.load(open(J));D=f'{O}/durate{a}.json';R=json.load(open(D)) if os.path.exists(D) else {};FATTE={k:1 for g in glob.glob(O+'/durate*.json') for k in json.load(open(g))};t0=time.time();tot=0;os.makedirs(O,exist_ok=True)
    for i,v in list(B.items())[a::n]:
        f=f'{O}/{i}.mp3'
        if os.path.exists(f) and i in FATTE:continue
        w,t,h=v[:3];nudo=len([c for c in t if c.isalpha()])
        if len(v)>3 and not v[3]:# risata sola: otto prove, si tiene la piu' vera
            P_=[]
            for s in range(8):
                x,ok=genera(w,t,h,s*7+sum(map(ord,i)));x=rifila(x);P_.append((naturale(x,t)-(0 if ok else 9),s,x))
                if P_[-1][0]>2.1:break
            q_,_,x=max(P_,key=lambda z:z[:2]);d=len(x)/SR;print(w,i,t,'voto',round(float(q_),2),round(d,2),flush=True);k=int(.12*SR);x[-k:]*=np.linspace(1,0,k)
        else:
         for s in range(4):
            x,ok=genera(w,t,h,s+int(os.environ.get('SEME',0))+sum(map(ord,i)));x=rifila(x);d=len(x)/SR
            if ok and d>nudo*.032 and d<2.2+nudo*.115:break   # troppo corta o infinita: un'altra prova
        x=x/max(.05,np.sqrt(np.mean(x[np.abs(x)>.01]**2)) if (np.abs(x)>.01).any() else 1)*.13;x=np.tanh(x*1.05)
        subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-codec:a','libmp3lame','-b:a',os.environ.get('BR','40k'),f],input=x.astype('<f4').tobytes(),check=True);R[i]=round(d,2);tot+=d;json.dump(R,open(D,'w'))
    print(len(R),'audio',round(tot),'s in',round(time.time()-t0),'s')
