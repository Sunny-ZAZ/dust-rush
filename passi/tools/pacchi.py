# le voci in pacchetti da ~24 battute vicine nella storia: python pacchi.py battute.json
import json,os,sys,glob
B=list(json.load(open(sys.argv[1])));D=json.load(open('voci/durate.json'));A=[os.path.basename(f)[:-4] for f in glob.glob('voci/*.mp3')]
P=sorted(set(A)-set(B));L=P+[k for k in B if k in set(A)];L=[k for k in L if k in B or len(k)<4]
for f in glob.glob('pub/v/*'):os.remove(f)
I={}
for n in range(0,len(L),24):
    b=b''
    for k in L[n:n+24]:
        x=open(f'voci/{k}.mp3','rb').read();I[k]=[n//24,len(b),len(x),D.get(k,1)];b+=x
    open(f'pub/v/{n//24}.bin','wb').write(b)
json.dump(I,open('pub/v/indice.json','w'),separators=(',',':'));print(len(L),'battute',n//24+1,'pacchetti')
