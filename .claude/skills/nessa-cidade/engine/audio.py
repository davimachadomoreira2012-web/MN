import numpy as np,subprocess
sr=44100;D=59.4;N=int(sr*D);rng=np.random.default_rng(3)
mus=np.zeros(N);fx=np.zeros(N)
def add(b,x,t,g=1):
    i=int(t*sr);x=x[:max(0,N-i)];b[i:i+len(x)]+=x*g
tt=lambda d:np.arange(int(d*sr))/sr
def pl(m,d=.5,br=.5):
    t=tt(d);f=440*2**((m-69)/12);return sum(np.sin(2*np.pi*f*k*t)*br**(k-1)*np.exp(-t*(6+3*k)) for k in range(1,6))*np.minimum(1,t/.003)
def bass(m,d=.35):
    t=tt(d);f=440*2**((m-69)/12);return (np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*np.exp(-t*7)*np.minimum(1,t/.005)
def nz(d,k):t=tt(d);return rng.standard_normal(len(t))*np.exp(-t*k)
def hp(x):return np.diff(x,prepend=0)
def kick():t=tt(.2);return np.sin(2*np.pi*(50*t+ 90*(1-np.exp(-t*30))/30))*np.exp(-t*18)

def seq(t0,t1,bpm,ch,mel,g=1,drum=True,swing=False):
    b=60/bpm;n=0
    while t0+n*b/2<t1-.05:
        t=t0+n*b/2;root,cd=ch[(n//8)%len(ch)];q=n%8
        if q in(0,4):
            add(mus,bass(root-(0 if q==0 else 5)),t,.5*g)
            if drum:add(mus,kick(),t,.45*g)
        if q%2==1:
            for m in cd:add(mus,pl(m,.3),t,.12*g)
            if drum:add(mus,hp(nz(.05,90)),t,.08*g)
        m=mel[n%len(mel)]
        if m:add(mus,pl(m,.5,.35),t,.19*g)
        n+=1
def pad(ms,t0,d,g):
    t=tt(d);e=np.minimum(1,np.minimum(t/.6,(d-t)/.6))
    for m in ms:
        f=440*2**((m-69)/12);add(mus,(np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*1.004*t)+.2*np.sin(4*np.pi*f*t))*e,t0,g)
C=[(48,[60,64,67]),(45,[57,60,64]),(41,[57,60,65]),(43,[59,62,67])]
M=[72,None,76,79,None,76,74,None,72,None,69,72,None,76,72,None,69,None,72,77,None,76,72,None,74,None,71,74,79,None,74,None]
seq(0,18.4,112,C,M)
seq(18.5,23.5,76,[(45,[57,60,64]),(41,[57,60,65])],[76,None,None,72,None,None,69,None],.9,False)
pad([33,45,48],23.6,5.4,.22);pad([32,44,47],28.9,4,.22);pad([33,45,52],32.8,3.9,.2)
x=23.6;i=0
while x<34.6:add(mus,bass([45,45,48,44][i%4],.3),x,.55);i+=1;x+=.33
for a0,ms in((36.6,[57,60,64]),(38.9,[53,57,60]),(41.2,[55,59,62]),(43.4,[48,55,64])):pad(ms,a0,2.6,.075)
for i,m in enumerate([76,72,69,72,77,72,69,65,74,71,67,71,76,72,67,64]):add(mus,pl(m,1,.3),36.7+i*.55,.2)
seq(45.9,49.9,124,C,[x and x+0 for x in M],1.1)
pad([44,47,50],50.0,6.8,.09)
for i in range(12):add(mus,pl([56,59,62,59][i%4],.35),50.2+i*.54,.2)
seq(56.95,58.9,124,C,M,1.1);add(mus,sum(pl(m,.8) for m in(48,60,64,67,72)),58.75,.25)
# fx
t=tt(3.6);roll=rng.standard_normal(len(t))*(.5+.5*np.sin(2*np.pi*22*t))*(.15+.85*t/3.6)
k=np.ones(40)/40;add(fx,np.convolve(roll,k,'same'),1.05,.65)
def cym(d=1.4):return hp(nz(d,3.5))
def pop(f=500):t=tt(.12);return np.sin(2*np.pi*(f*t+2500*t*t))*np.exp(-t*28)
def whoosh(d=.45):
    t=tt(d);x=np.convolve(rng.standard_normal(len(t)),np.ones(14)/14,'same');return x*np.sin(np.pi*t/d)**2
def boom():t=tt(.5);return np.sin(2*np.pi*(45*t+5*(1-np.exp(-t*25))))*np.exp(-t*8)+nz(.5,40)*.5
def ding(m=84):t=tt(1);f=440*2**((m-69)/12);return (np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*2.76*f*t))*np.exp(-t*5)

def thun(d=1.8):t=tt(d);x=np.convolve(rng.standard_normal(len(t)),np.ones(120)/120,'same')*9;return x*np.exp(-t*2.4)+nz(d,30)*.5
for i in range(5):add(fx,pop(380+i*70),.05+i*.08,.3)
t=tt(.5);add(fx,np.sin(2*np.pi*(420*t-330*t*t))*np.exp(-t*4),4.25,.35)
for x in(5.3,7.25,9.05,11.5,15.2,18.4,23.4,27.5,36.5,41.2,49.9,56.85):add(fx,whoosh(),x,.55)
for x in(11.9,14.5,16.4,21.9,31.4,37.55,43.45,47.9,53.85,56.95,57.6):add(fx,pop(400+rng.random()*250),x,.4)
add(fx,ding(84),5.4,.2);add(fx,ding(88),5.6,.2)
rain=lambda d:hp(rng.standard_normal(int(d*sr)))*np.minimum(1,np.minimum(tt(d)/.4,(d-tt(d))/.4))
add(fx,rain(1.7),7.35,.07);add(fx,rain(21.2),25,.075)
add(fx,thun(),10.72,.7)
t=tt(.3)
for x in(13.0,13.28):add(fx,np.sign(np.sin(2*np.pi*140*t))*np.exp(-t*5),x,.09)
for i,m in enumerate((67,65,64,60)):add(fx,pl(m,.5),22.3+i*.16,.22)
for x in(26.05,28.1,30.25,30.77,31.29,31.81,32.33):add(fx,thun(),x,.42)
for i,m in enumerate((60,64,67,72,76,79,84)):add(fx,pl(m,.9,.6),46.3+i*.09,.3)
add(fx,cym(),47.8,.35)
add(fx,boom(),50.0,.45);add(fx,boom(),53.9,.7)
t=tt(1.2);add(fx,(np.sin(2*np.pi*185*t)+np.sin(2*np.pi*262*t)+np.sin(2*np.pi*196*t))*np.exp(-t*2),53.9,.13)
raw=subprocess.run(['ffmpeg','-v','error','-i','vo.mp3','-ar',str(sr),'-ac','1','-f','f32le','-'],capture_output=True).stdout
vo=np.zeros(N);v=np.frombuffer(raw,np.float32)[:N];vo[:len(v)]=v
env=np.convolve(np.abs(vo),np.ones(6000)/6000,'same');duck=1-.55*np.minimum(1,env/.05)
out=vo*1.0+mus*.34*duck+fx*.42*(1-.25*np.minimum(1,env/.05))
out*=np.minimum(1,(D-np.arange(N)/sr)/.4);out/=max(1,np.abs(out).max()/.97)
subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-af','loudnorm=I=-14:TP=-1.5:LRA=9','-ar','48000','-ac','2','mix.wav'],input=out.astype(np.float32).tobytes())
