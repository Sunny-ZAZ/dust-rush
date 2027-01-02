# raccoglie tutte le battute della storia: python battute.py USCITA.json
import re,sys,json,glob
def firma(w,t):
    h=5381
    for c in (w+'|'+t).encode('utf-16-le')[::1] and [ord(x) for x in w+'|'+t]:h=((h*33)&0xffffffff)^c
    d='0123456789abcdefghijklmnopqrstuvwxyz';o=''
    while h:o=d[h%36]+o;h//=36
    return o or '0'
K='io aera madre kaya mirel juno sena theo prof elda bruno iris lena bea rox tilde voce lei lui bimbo'.split();R={}
for f in ['src/cap12.js','src/cap34.js','src/secondarie.js','src/feste.js','src/legami.js','src/telefono.js','src/vita.js','src/famiglia.js','src/bimbi.js','src/palestre.js','src/partite.js','src/missioni23.js','src/uscite.js','src/missioni25.js']:
    s=open(f).read()
    for m in re.finditer(r"(?:^|`)\s*(%s)(?: \w+)?: ([^`\n]+)"%'|'.join(K),s,re.M):R[firma(m[1],m[2].strip())]=[m[1],m[2].strip()]
    for m in re.finditer(r"'(%s): ((?:[^'\\]|\\.)+)'"%'|'.join(K),s):t=m[2].replace("\\'","'");R[firma(m[1],t)]=[m[1],t]
for m in re.finditer(r"'((?:%s) \w+: (?:[^'\\]|\\.)+)'"%'|'.join(K),open('src/famiglia.js').read()):
    for r in m[1].replace("\\'","'").split('\\n'):
        q=re.match(r'(\w+)(?: \w+)?: (.+)',r)
        if q:R[firma(q[1],q[2].strip())]=[q[1],q[2].strip()]
for w,v in json.load(open('src/frasi.json')).items():
    for L in v.values():
        for t in L:R[firma(w,t)]=[w,t]
s=open('src/telefono.js').read();i=s.index('const SAL=');b=s[i:s.index(';G.FRASI')]
for t in re.findall(r"'((?:[^'\\]|\\.)+)'",b):
    t=t.replace("\\'","'")
    for w in('lei','lui'):
        if len(t)>4:R[firma(w,t)]=[w,t]
json.dump(R,open(sys.argv[1],'w'),ensure_ascii=False);from collections import Counter;print(len(R),Counter(v[0] for v in R.values()),sum(len(v[1]) for v in R.values()))
