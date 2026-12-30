# Musica e suoni d'ambiente, composti qui: python musica.py USCITA
import numpy as np,subprocess,sys
O=sys.argv[1];R=44100;rn=np.random.RandomState(5)
f=lambda m:440*2**((m-69)/12)
def salva(n,x,k='112k'):
    x=x/np.abs(x).max()*.8;subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(R),'-ac','2','-i','-','-b:a',k,f'{O}/{n}.mp3'],input=x.astype('<f4').tobytes());print(n,round(len(x)/R,1),'s')
def eco(x,t=1.6,w=.25):
    n=int(R*t*1.6);y=np.zeros_like(x);N=len(x)
    for c in(0,1):
        h=rn.randn(n)*np.exp(-np.arange(n)/R*6.9/t);h=np.convolve(h,np.ones(9)/9,'same');h[:200]*=.2;M=2**int(np.ceil(np.log2(N+n)));z=np.fft.irfft(np.fft.rfft(x[:,c],M)*np.fft.rfft(h/np.sqrt((h**2).sum()),M),M);y[:,c]=z[:N];y[:len(z)-N if len(z)-N<n else n,c]+=z[N:N+n][:n]   # la coda rientra all'inizio: il giro e' continuo
    return x+y*w
def metti(b,x,t,g,p=0):
    i=int(t*R)%len(b);idx=(i+np.arange(len(x)))%len(b);b[idx,0]+=x*g*np.cos((p+1)*np.pi/4);b[idx,1]+=x*g*np.sin((p+1)*np.pi/4)
def piano(m,d,v=1):
    t=np.arange(int(R*(d+1.2)))/R;h=f(m);x=sum(np.sin(2*np.pi*h*k*np.sqrt(1+.0004*k*k)*t)*a*np.exp(-t*(1.1+.75*k)*(h/260)**.5) for k,a in((1,1),(2,.42*v),(3,.20*v),(4,.10*v),(5,.05*v)));x+=np.convolve(rn.randn(len(t)),np.ones(20)/20,'same')*np.exp(-t*90)*.25;return x*np.minimum(1,t/.004)*np.minimum(1,np.maximum(0,(d+1.2-t)/.4))
def corda(m,d,lum=.5):
    n=int(R/f(m));b=rn.uniform(-1,1,n);b=np.convolve(b,np.ones(3)/3,'same');N=int(R*d);y=np.zeros(N)
    y[:n]=b
    for i in range(n,N,n):
        p=y[i-n:i];q=(p+np.roll(p,1))*.5*lum+p*(1-lum);y[i:i+n]=q[:len(y[i:i+n])]*.990
    return y*np.exp(-np.arange(N)/R*1.6)
def pad(ms,d):
    t=np.arange(int(R*d))/R;x=0
    for m in ms:
        for q in(-.06,.05):x=x+np.sin(2*np.pi*f(m+q)*t+rn.rand()*6)+.25*np.sin(4*np.pi*f(m+q)*t)
    return x*np.minimum(1,t/1.2)*np.minimum(1,(d-t)/1.2)/len(ms)
def spazzola(d=.14):t=np.arange(int(R*d))/R;x=rn.randn(len(t));return (x-np.convolve(x,np.ones(6)/6,'same'))*np.exp(-t*34)
def cassa():t=np.arange(int(R*.25))/R;return np.sin(2*np.pi*(48*t+3.2*(1-np.exp(-t*30))))*np.exp(-t*15)
# ---- casa: calda, tranquilla, 76 al minuto, 16 battute
def casa():
    q=60/76;B=np.zeros((int(q*4*16*R),2));A=[(48,[60,64,67,71]),(45,[60,64,67,72]),(41,[60,65,69,72]),(43,[59,62,67,69])]*2+[(40,[59,64,67,71]),(45,[60,64,69,72]),(50,[60,65,69,72]),(43,[59,65,67,74])]+[(41,[60,64,69,72]),(43,[59,62,67,71]),(48,[60,64,67,74]),(48,[60,64,67,71])]
    mel={0:[(0,76,1.5),(1.5,74,.5),(2,72,1),(3,67,1)],1:[(0,69,2),(2.5,72,.5),(3,74,1)],2:[(0,72,1.5),(1.5,69,.5),(2,65,2)],3:[(0,67,3)],4:[(0,76,1),(1,79,1),(2,76,1),(3,72,1)],5:[(0,74,1.5),(1.5,72,.5),(2,69,2)],6:[(.5,69,.5),(1,72,1),(2,77,1),(3,76,1)],7:[(0,74,3)],8:[(0,71,1.5),(1.5,74,.5),(2,79,2)],9:[(0,76,1),(1,72,2)],10:[(0,77,1),(1,76,1),(2,74,1),(3,72,1)],11:[(0,74,2),(2,71,2)],12:[(0,72,1.5),(1.5,76,.5),(2,81,2)],13:[(0,79,1),(1,74,2)],14:[(0,76,3)],15:[(1,79,.5),(1.5,84,2)]}
    for i,(b,c) in enumerate(A):
        T0=i*4*q;metti(B,piano(b,3.2,.7),T0,.30);metti(B,pad([x-0 for x in c[:3]],4.6*q),T0-.3,.045)
        for k,s in enumerate([0,1,2,3,2,1,2,3]):metti(B,corda(c[s],1.8,.55),T0+(k*.5+(.07 if k%2 else 0))*q+rn.rand()*.008,.13*(1 if k%4==0 else .75),-.35)
        for t,m,d in mel[i]:metti(B,piano(m,d*q,.8),T0+t*q+rn.rand()*.012,.24,.25)
        if i>3:
            metti(B,cassa(),T0,.20);metti(B,cassa(),T0+2.5*q,.13)
            for k in range(8):metti(B,spazzola(),T0+(k*.5+(.07 if k%2 else 0))*q,.028 if k%2 else .045,.3)
    salva('m_casa',eco(B,1.9,.22))
# ---- birichina: pizzicati, quando sei piccolo e qualcuno ride di te
def gioco():
    q=60/112;B=np.zeros((int(q*4*8*R),2));A=[(43,[62,67,71]),(43,[62,67,71]),(48,[64,67,72]),(50,[62,66,69]),(43,[62,67,71]),(40,[64,67,71]),(45,[64,69,72]),(50,[62,66,72])]
    mel=[[(0,79),(.5,78),(1,79),(2,74),(3,71)],[(0,67),(.5,69),(1,71),(2.5,74)],[(0,76),(.5,75),(1,76),(2,79),(3,84)],[(0,81),(1,78),(2,74)],[(0,79),(.5,78),(1,79),(2,83),(3,86)],[(0,83),(.5,81),(1,79),(2.5,76)],[(0,72),(.5,74),(1,76),(1.5,78),(2,81)],[(0,78),(1,74),(2,79)]]
    for i,(b,c) in enumerate(A):
        T0=i*4*q
        for k in range(4):
            if k%2==0:metti(B,corda(b+(7 if k==2 else 0),.7,.8),T0+k*q,.42)
            else:
                for m in c:metti(B,corda(m,.35,.6),T0+k*q,.12,-.3)
            metti(B,spazzola(.07),T0+(k+.5)*q,.03,.4)
        for t,m in mel[i]:metti(B,corda(m,.6,.45),T0+t*q,.30,.2);metti(B,piano(m+12,.12,.3),T0+t*q,.05,.2)
    salva('m_gioco',eco(B,.9,.16))
# ---- fuori: uccellini, foglie, vento leggero
def natura():
    d=40;N=d*R;B=np.zeros((N,2))
    for c in(0,1):
        x=rn.randn(N);X=np.fft.rfft(x);h=np.fft.rfftfreq(N,1/R);X*=1/(1+(h/420)**1.3)*(h>70);v=np.fft.irfft(X,N);t=np.arange(N)/N*2*np.pi;B[:,c]+=v/np.abs(v).max()*.10*(1+.6*np.sin(3*t+c)+.3*np.sin(7*t))
    for _ in range(46):
        T0=rn.rand()*d;b=rn.uniform(2600,4800);p=rn.uniform(-.9,.9);g=rn.uniform(.02,.09);tipo=rn.randint(3)
        for k in range(rn.randint(2,7)):
            L=rn.uniform(.05,.13);t=np.arange(int(R*L))/R;u=t/L;h=b*(1+[.25*np.sin(np.pi*u),.35*(1-u),.10*np.sin(2*np.pi*u*5)][tipo]);x=np.sin(2*np.pi*np.cumsum(h)/R)*np.sin(np.pi*u)**.7;metti(B,x,T0+k*(L+rn.uniform(.03,.08)),g,p)
    salva('a_natura',eco(B,1.4,.35),'80k')
def orologio():
    d=8;B=np.zeros((d*R,2))
    for i in range(d):t=np.arange(int(R*.05))/R;x=(np.sin(2*np.pi*(2100 if i%2 else 2500)*t)+.5*rn.randn(len(t)))*np.exp(-t*160);metti(B,x,i+.1,.5,.5)
    salva('a_orologio',eco(B,.5,.1),'64k')
casa();gioco();natura();orologio()
