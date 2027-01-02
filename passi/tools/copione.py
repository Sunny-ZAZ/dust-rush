# il regista delle voci: per ogni battuta decide tono, risata e quanto osare. python copione.py USCITA.json
# rilegge i copioni come battute.py, ma tiene l'emozione e il posto da cui viene la battuta
import re,sys,json,glob
def firma(w,t):
    h=5381
    for x in w+'|'+t:h=((h*33)&0xffffffff)^ord(x)
    d='0123456789abcdefghijklmnopqrstuvwxyz';o=''
    while h:o=d[h%36]+o;h//=36
    return o or '0'
F=json.load(open('src/frasi.json'));K='|'.join(set('io aera madre kaya mirel juno sena theo prof elda bruno iris lena bea rox tilde voce lei lui bimbo'.split())|set(F))
CRUDI={'palestre.js','partite.js','missioni23.js','uscite.js','famiglia.js'};FREDDE={'petra','olga','mirel','rox','sena','prof','elda','madre','alte','sere','vera'};SPACCONE={'zoe','juno','lena','bea','aera','dafne','nives','buffa','prep'};DOLCI={'dora','kaya','tilde','greta','curi'}
# chiavi di frasi.json: crudeli a voce piena, crudeli indifferenti, tenere, spaventate
C=set('c i w e u z q1 k1 kp v o k0 k2 t h mk mn ma ms p a y f b l rn rs'.split());I=set('q0 q2 x_ignora'.split());SCUSA=set('q n'.split())
def tono(w,t,emo,fonte,chiave):
    n=int(firma(w,t),36);r=n%100;cr=(chiave in C) or (chiave is None and fonte in CRUDI and w not in('io','bimbo'))
    if w=='bimbo':return t,.7
    if w=='io':
        if chiave or emo in('paura','choc','sforzo'):return ('[fear] ' if r<55 else '[gasp] ' if r<80 else '[groan] ')+t,.85
        return {'risata':'[chuckle] ','gioia':'[happy] ','triste':'[sigh] ','sollievo':'[sigh] ','sorpresa':'[surprised] ','sospiro':'[sigh] '}.get(emo,'')+t,.75
    if chiave in SCUSA:return ('[gasp] ' if r<70 else '[surprised] ')+t,.75
    if chiave in I:return ('[sigh] ' if r<45 else '')+t,.6
    if cr:
        gia=re.match(r'(ha|hee|aww|ew|ugh|oh)\b',t.lower())
        if w in FREDDE:# gelida: niente urla, una risata corta dal naso
            if emo=='risata':return '[sarcastic] '+t+' [chuckle]',.72
            return ('[sarcastic] ' if r<70 else '[sigh] ' if r<80 and not gia else '')+t,.7
        if w in DOLCI:# allegra e spietata: il contrasto fa paura
            if emo=='risata':return '[happy] '+t+' [chuckle]',.8
            return ('[happy] ' if r<65 else '[sarcastic] ')+t,.85
        # spaccona: ride forte in faccia
        if emo=='risata':return ('[sarcastic] ' if r<55 else '[happy] ')+t+' [chuckle]',.82
        return ('[angry] ' if r<48 else '[sarcastic] ' if r<82 else '[dramatic] ')+t,.9
    # gentile o normale: risatina, mai la risata grossa
    p={'risata':('[happy] ',' [chuckle]',.75),'gioia':('[happy] ','',.75),'sorriso':('','',.7),'dolce':('','',.6),'serena':('','',.6),'furba':('[sarcastic] ','',.75),'seria':('','',.65),'paura':('[fear] ','',.8),'choc':('[gasp] ','',.8),'sorpresa':('[surprised] ','',.8),'curiosa':('','',.75),'dubbio':('','',.7),'triste':('[sigh] ','',.65),'sospiro':('[sigh] ','',.65),'sollievo':('[sigh] ','',.7),'sforzo':('[groan] ','',.8),'schifata':('[sarcastic] ','',.85)}.get(emo)
    if not p:p=('[happy] ' if chiave in('g','r','j','d','s') and r<60 else '','',.72)
    return p[0]+t+p[1],p[2]
RISE=dict(  # risate sole: cN cattive, gN gentili
 fredda=(['[chuckle]','[chuckle]'],['[chuckle]','[chuckle]']),
 spaccona=(['[laugh]','[laugh]'],['[chuckle]','[chuckle]']),
 dolce=(['[laugh]','[laugh]'],['[chuckle]','[chuckle]']))
def raccogli():
    R={}
    def m(w,t,emo=None,fonte='',ch=None):
        t=t.strip();R.setdefault(firma(w,t),[w,*tono(w,t,emo,fonte,ch),t])
    for f in ['palestre.js','partite.js','missioni23.js','uscite.js','missioni25.js','cap12.js','cap34.js','secondarie.js','feste.js','legami.js','telefono.js','vita.js','famiglia.js','bimbi.js']:
        s=open('src/'+f).read()
        for a in re.finditer(r"(?:^|`)\s*(%s)(?: (\w+))?: ([^`\n]+)"%K,s,re.M):m(a[1],a[3],a[2],f)
        for a in re.finditer(r"'((?:%s)(?: \w+)?: (?:[^'\\]|\\.)+)'"%K,s):
            for r in a[1].replace("\\'","'").split('\\n'):
                q=re.match(r'(\w+)(?: (\w+))?: (.+)',r)
                if q:m(q[1],q[3],q[2],f)
    for w,v in F.items():
        for k,L in v.items():
            for t in L:m(w,t,None,'frasi',k)
    s=open('src/telefono.js').read();i=s.index('const SAL=');b=s[i:s.index(';G.FRASI')]
    for t in re.findall(r"'((?:[^'\\]|\\.)+)'",b):
        t=t.replace("\\'","'")
        if len(t)>4:
            for w in('lei','lui'):m(w,t)
    for w in F:
        if w in('io','bimbo','theo','bruno'):continue
        st='fredda' if w in FREDDE else 'dolce' if w in DOLCI else 'spaccona'
        for j in(0,1):
            for tip,L in zip('cg',RISE[st]):R[firma(w,f'~{tip}{j}')]=[w,L[j],.8 if tip=='c' else .7,'']
    return R
if __name__=='__main__':
    R=raccogli();# i "ha ha ha" scritti, letti ad alta voce, suonano finti: al loro posto una risatina vera
for v in R.values():
    if len(v)>3 and v[3]:
        t=re.sub(r"\b(?:ah|aha|ha|hee|heh)(?:[ ,-]+(?:ha|hee|heh)\b)+[!.]*",'[chuckle]',v[1],flags=re.I);t=re.sub(r'\[chuckle\](?:\s*\[chuckle\])+','[chuckle]',t);v[1]=t
json.dump(R,open(sys.argv[1],'w'),ensure_ascii=False);from collections import Counter;print(len(R),Counter((re.match(r'\[(\w+)',v[1]) or [0,'-'])[1] for v in R.values()))
