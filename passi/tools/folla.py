# unisce i pezzi della folla in un file solo: python folla.py CARTELLA USCITA
import sys,json,glob,base64,gzip,struct
D,O=sys.argv[1:3];H=[];B=b''
def met(x):
    global B
    x=base64.b64decode(x);o=len(B);B+=x+b'\0'*((-len(x))%4);return [o,len(x)]
for f in sorted(glob.glob(D+'/folla_g_*.json')):
    r=json.load(open(f));H.append(dict(id=r['id'],alto=r['alto'],alza=r['alza'],clip=r['clip'],no=r['no'],f=met(r['f']),liv=[dict(n=l['n'],t=l['t'],v=met(l['v']),i=met(l['i'])) for l in r['liv']]))
h=json.dumps(H,separators=(',',':')).encode();h+=b' '*((-len(h))%4);d=struct.pack('<I',len(h))+h+B;open(O,'wb').write(gzip.compress(d,9));print(len(H),len(d),len(open(O,'rb').read()))
