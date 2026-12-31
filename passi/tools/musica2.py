# Altre musiche composte qui: python musica2.py USCITA nome...
import sys,re,os
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'musica.py')).read();exec(src[:src.index('# ---- casa')])
def brano(nome,bpm,acc,mel,bat='niente',arp='corda',vel=1,eco_=(1.6,.22),basso=1,pd=.045,sw=.0):
    """mel: per battuta, stringa 'nota:durata' separata da spazi, '-' = pausa"""
    q=60/bpm;n=len(acc);B=np.zeros((int(q*4*n*R),2))
    for i,(b,c) in enumerate(acc):
        T0=i*4*q
        if pd:metti(B,pad(c[:3],4.6*q),T0-.3,pd)
        if basso:
            for k,(d,o) in enumerate([(0,0),(1.5,0),(2,7),(3.5,0)] if bat!='niente' else [(0,0),(2,7)]):metti(B,corda(b+o,1.0,.85),T0+d*q,.34*basso)
        for k in range(8):
            s=[0,2,1,3,2,1,3,2][k]%len(c);x=corda(c[s],1.5,.5) if arp=='corda' else piano(c[s],.7,.4)
            metti(B,x,T0+(k*.5+(sw if k%2 else 0))*q+rn.rand()*.008,(.13 if arp=='corda' else .10)*(1 if k%4==0 else .7),-.4)
        t=0
        for w in mel[i%len(mel)].split():
            m,_,d=w.partition(':');d=float(d or 1)
            if m!='-':metti(B,piano(int(m),d*q,.85),T0+t*q+rn.rand()*.012,.24*vel,.25)
            t+=d
        if bat in('piana','viva') and i>1:
            for d in ([0,2] if bat=='piana' else [0,1,2,3]):metti(B,cassa(),T0+d*q,.24)
            for k in range(8):metti(B,spazzola(.10),T0+(k*.5+(sw if k%2 else 0))*q,.05 if k%2 else .03,.3)
            for d in(1,3):metti(B,spazzola(.24),T0+d*q,.11,-.1)
    salva(nome,eco(B,*eco_),'96k')
D=dict
def m_citta():brano('m_citta',98,[(48,[60,64,67,74]),(45,[60,64,69,72]),(41,[60,65,69,76]),(43,[62,67,71,74])]*2+[(50,[62,65,69,72]),(43,[59,65,67,74]),(40,[59,64,67,71]),(45,[60,64,69,76]),(41,[60,65,69,72]),(43,[62,65,71,74]),(48,[60,64,67,72]),(43,[59,62,67,71])],
 ['79:1.5 76:.5 74:1 72:1','- 72:.5 74:.5 76:2','77:1 76:.5 72:.5 69:2','- 71:.5 72:.5 74:2','79:1 81:.5 79:.5 76:2','- 76:.5 74:.5 72:1 69:1','69:1 72:1 77:1 76:1','74:3 -','77:1.5 76:.5 74:2','- 74:1 71:1 67:1','71:1 72:.5 74:.5 76:2','72:3 -','69:.5 72:.5 77:1 76:1 72:1','74:2 79:2','76:1 74:.5 72:2.5','-:4'],'piana',sw=.10)
def m_disco():
    q=60/124;N=16;B=np.zeros((int(q*4*N*R),2));A=[(45,[57,60,64,69]),(41,[57,60,65,69]),(48,[55,60,64,67]),(43,[55,59,62,67])]*4
    def cassa2():t=np.arange(int(R*.30))/R;return np.sin(2*np.pi*(46*t+4.2*(1-np.exp(-t*34))))*np.exp(-t*11)
    def basso2(m,d):t=np.arange(int(R*d))/R;f=440*2**((m-69)/12);x=sum(np.sin(2*np.pi*f*k*t)/k*np.exp(-t*k*3.2) for k in range(1,9));return x*np.minimum(1,t*300)*np.exp(-t*3)*np.minimum(1,(d-t)*200)
    def lama(m,d):t=np.arange(int(R*d))/R;x=0
    def accordo(L,d):
        t=np.arange(int(R*d))/R;x=0
        for m in L:
            for de in(-.06,.05):f=440*2**((m+de-69)/12);x=x+sum(np.sin(2*np.pi*f*k*t+k)/k*np.exp(-t*k*2.2) for k in range(1,8))
        return x*np.minimum(1,t*200)*np.exp(-t*5)*.35
    mel=['81:.5 84:.5 81:.5 79:.5 76:1 -:1','77:.5 81:.5 77:.5 76:.5 72:1 -:1','79:.5 84:.5 88:.5 84:.5 79:1 -:1','- 74:.5 79:.5 83:1 79:1']
    for i,(b,c) in enumerate(A):
        T0=i*4*q;pieno=i>=4
        for k in range(4):metti(B,cassa2(),T0+k*q,.34 if i!=7 or k<2 else .0)
        for k in range(8):
            if k%2:metti(B,basso2(b-12 if k%4==1 else b,.42*q),T0+k*.5*q,.20);metti(B,spazzola(.07),T0+k*.5*q,.10,.25)
        for k in (1,3):metti(B,spazzola(.20),T0+k*q,.14,-.1)
        for d in ((.5,1.25,2.5,3.25) if pieno else (.5,2.5)):metti(B,accordo(c,.55*q),T0+d*q,.10,-.25)
        if pieno:metti(B,pad(c[:3],4.4*q),T0,.022)
        if i>=8:
            t=0
            for w in mel[i%4].split():
                m,_,d=w.partition(':');d=float(d or 1)
                if m!='-' and m!='':metti(B,piano(int(m),d*q,1),T0+t*q,.16,.25)
                t+=d
    salva('m_disco',eco(B,.7,.10),'96k')
def m_notte():brano('m_notte',70,[(45,[60,64,67,71]),(50,[60,65,69,72]),(43,[59,62,65,69]),(48,[59,64,67,71]),(41,[57,60,64,69]),(47,[57,62,65,69]),(40,[56,59,62,68]),(45,[57,60,64,71])]*2,
 ['- 76:1.5 74:.5 72:1','69:2 -:2','- 74:1 72:.5 71:1.5','67:3 -','- 69:.5 72:.5 76:2','74:1.5 72:.5 71:2','- 68:1 71:1 74:1','72:3 -'],'piana','piano',.8,(2.4,.34),.8,.06,.14)
def m_strada():brano('m_strada',124,[(43,[59,62,67,74]),(50,[62,66,69,74]),(40,[59,64,67,71]),(48,[60,64,67,72])]*3+[(45,[60,64,69,72]),(40,[59,64,67,71]),(48,[60,64,67,76]),(50,[62,66,69,74])],
 ['74:.5 74:.5 79:1 78:.5 74:1.5','- 69:.5 71:.5 74:2','76:.5 76:.5 79:1 76:.5 71:1.5','72:1 71:1 67:2','83:1 81:.5 79:.5 74:2','78:1 76:.5 74:.5 69:2','71:.5 74:.5 76:1 79:2','76:1 74:1 72:2'],'viva',eco_=(1.1,.15),pd=.03)
def m_mare():brano('m_mare',84,[(41,[60,65,69,72]),(48,[60,64,67,76]),(46,[62,65,70,74]),(48,[60,64,67,70])]*2+[(50,[62,65,69,74]),(46,[62,65,70,77]),(41,[60,65,69,72]),(48,[60,64,67,72])]*2,
 ['81:1 79:.5 77:.5 72:2','76:1.5 74:.5 72:2','74:1 77:1 82:1 81:1','79:3 -','81:.5 82:.5 84:1 81:2','79:1 76:1 72:2','70:.5 72:.5 74:1 77:2','76:2 72:2','77:1.5 76:.5 74:2','- 74:.5 77:.5 82:2','81:1 77:1 72:2','74:.5 76:.5 79:3'],eco_=(2.0,.28),sw=.06)
def m_neve():brano('m_neve',62,[(45,[57,64,69,72]),(41,[57,60,65,69]),(48,[55,60,64,67]),(43,[55,59,62,67]),(50,[57,62,65,69]),(45,[57,60,64,69]),(41,[57,60,65,72]),(40,[56,59,64,68])]*2,
 ['76:3 74:1','72:2 69:2','- 67:1 72:1 74:1','71:4','- 74:1 77:1 76:1','72:2 69:2','- 69:.5 71:.5 72:1 77:1','76:4'],'niente','piano',.9,(3.2,.45),.7,.08)
def onde():
    n=R*36;x=np.zeros((n,2));t=np.arange(n)/R
    for c in(0,1):
        w=rn.randn(n);F=np.fft.rfft(w);fr=np.fft.rfftfreq(n,1/R);lo=np.fft.irfft(F/(1+(fr/420)**2),n);hi=np.fft.irfft(F*(fr>900)/(1+(fr/5200)**2),n);lo/=lo.std();hi/=hi.std();e=0
        for p,a in((9,1),(12,.8),(7.2,.4)):u=(t/p+.13*c)%1;e=e+a*np.where(u<.35,(u/.35)**2,np.exp(-(u-.35)*4.2))
        x[:,c]=lo*(.25+.5*e)+hi*.28*e**1.6
    salva('a_mare',x,'80k')
def traffico():
    n=R*40;x=np.zeros((n,2));t=np.arange(n)/R;fr=np.fft.rfftfreq(n,1/R)
    for c in(0,1):w=np.fft.rfft(rn.randn(n));x[:,c]=np.fft.irfft(w/(1+(fr/160)**2),n);x[:,c]/=x[:,c].std()
    w=np.fft.irfft(np.fft.rfft(rn.randn(n))*(fr>120)/(1+(fr/900)**2),n);w/=w.std()
    for k in range(9):
        c0=rn.rand()*40;d=(t-c0+20)%40-20;e=np.exp(-(d/1.7)**2)*(.5+rn.rand()*.7);p=np.tanh(d)*rn.choice([-1,1]);x[:,0]+=w*e*(1-p)*.8;x[:,1]+=w*e*(1+p)*.8
    salva('a_citta',x,'80k')
for k in sys.argv[2:]:globals()[k]()
