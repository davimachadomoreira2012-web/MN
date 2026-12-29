import numpy as np,json,subprocess
TL=json.load(open('tl.json'));D=TL['D'];sr=44100;N=int(sr*D);rng=np.random.default_rng(3);mus=np.zeros(N);fx=np.zeros(N)
I=lambda t:float(np.interp(t,TL['A'],TL['B']))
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
def cym(d=1.4):return hp(nz(d,3.5))
def pop(f=500):t=tt(.12);return np.sin(2*np.pi*(f*t+2500*t*t))*np.exp(-t*28)
def whoosh(d=.45):
    t=tt(d);x=np.convolve(rng.standard_normal(len(t)),np.ones(14)/14,'same');return x*np.sin(np.pi*t/d)**2
def boom():t=tt(.5);return np.sin(2*np.pi*(45*t+5*(1-np.exp(-t*25))))*np.exp(-t*8)+nz(.5,40)*.5
def ding(m=84):t=tt(1);f=440*2**((m-69)/12);return (np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*2.76*f*t))*np.exp(-t*5)

def thun(d=1.8):t=tt(d);x=np.convolve(rng.standard_normal(len(t)),np.ones(120)/120,'same')*9;return x*np.exp(-t*2.4)+nz(d,30)*.5

Tw=lambda:np.sin
def passo():t=tt(.09);return np.sin(2*np.pi*(95-200*t)*t)*np.exp(-t*45)+hp(nz(.09,70))*.25
def soluco():t=tt(.28);return np.sin(2*np.pi*(520*t+500*t*t))*np.exp(-t*12)*np.minimum(1,t/.02)*.35+hp(nz(.28,14))*.1
def slide():t=tt(.5);return np.sin(2*np.pi*(420*t-330*t*t))*np.exp(-t*4)
def up():t=tt(.4);return np.sin(2*np.pi*(400*t+900*t*t))*np.minimum(1,(.4-t)*9)*.3
def erro():t=tt(.62);return np.sign(np.sin(2*np.pi*140*t))*np.exp(-(t%.3)*5)*.25
def chord(ms,g,d=.5,br=.6):
    x=np.zeros(int((len(ms)*g+1)*sr))
    for i,m in enumerate(ms):y=pl(m,1,br);k=int(i*g*sr);x[k:k+len(y)]+=y[:len(x)-k]
    return x
def viva():
    t=tt(1.8);n=np.convolve(rng.standard_normal(len(t)),np.ones(9)/9,'same')*np.minimum(1,t/.15)*np.exp(-t*1.3)
    for _ in range(45):
        k=int(rng.random()*1.5*sr);y=hp(nz(.04,110))*.8;n[k:k+len(y)]+=y[:len(n)-k]
    return n
def revela():t=tt(1.2);return (np.sin(2*np.pi*185*t)+np.sin(2*np.pi*262*t)+np.sin(2*np.pi*196*t))*np.exp(-t*2.2)*.35+np.pad(boom(),(0,len(t)-len(boom())))
def rangef():t=tt(.35);return np.sin(2*np.pi*(700*t+60*np.sin(2*np.pi*13*t)/13))*np.sin(np.pi*t/.35)*.18
S=dict(pop=lambda:pop(400+rng.random()*250)*.4,slide=lambda:slide()*.4,ding=lambda:ding(84)*.28,up=up,plim=lambda:ding(91)*.2,trovao=lambda:thun()*.55,erro=erro,triste=lambda:chord([67,65,64,60],.17)*.3,
 whoosh=lambda:whoosh(.3)*.9,boom=lambda:boom()*.7,passo=lambda:passo()*.6,soluco=soluco,arco=lambda:chord([60,64,67,72,76,79,84],.09)*.32,viva=lambda:viva()*.5,prato=lambda:cym()*.35,range=rangef,revela=lambda:revela()*.6,xiu=lambda:hp(nz(.6,5))*.25)
for e in TL['ev']:
    x=S[e['snd']]();t=e['t']-(.12 if e['snd']=='whoosh' else 0);add(fx,x,max(0,t),e['g'])
C=[(48,[60,64,67]),(45,[57,60,64]),(41,[57,60,65]),(43,[59,62,67])]
M=[72,None,76,79,None,76,74,None,72,None,69,72,None,76,72,None,69,None,72,77,None,76,72,None,74,None,71,74,79,None,74,None]
seq(0,I(7.3),112,C,M)
pad([57,60,64],I(7.3),I(9.1)-I(7.3)+.3,.09)                      # triste
x=I(9.08)
while x<I(10.42):add(mus,bass(41,.2),x,.8);x+=.17               # raiva crescendo
seq(I(11.55),I(18.4),112,C,M)
seq(I(18.5),I(23.4),76,[(45,[57,60,64]),(41,[57,60,65])],[76,None,None,72,None,None,69,None],.9,False)
p=[I(x) for x in(23.6,28.9,32.8,36.6)]
for ms,x0,x1 in(([33,45,48],p[0],p[1]),([32,44,47],p[1],p[2]),([33,45,52],p[2],p[3])):pad(ms,x0,x1-x0+.4,.22)
x=p[0];i=0
while x<I(34.6):add(mus,bass([45,45,48,44][i%4],.3),x,.55);i+=1;x+=.31
q=[I(x) for x in(36.7,38.9,41.3,43.4,45.8)]
for k,ms in enumerate(([57,60,64],[53,57,60],[55,59,62],[48,55,64])):pad(ms,q[k],q[k+1]-q[k]+.4,.075)
for i,m in enumerate([76,72,69,72,77,72,69,65,74,71,67,71,76,72,67,64]):add(mus,pl(m,1,.3),q[0]+i*(q[4]-q[0])/16,.2)
seq(I(46.46),I(49.9),124,C,M,1.1)
z=I(50.0);z1=I(53.7);pad([44,47,50],z,I(56.8)-z,.09);x=z;i=0
while x<z1:add(mus,pl([56,59,62,59][i%4],.35),x,.2);i+=1;x+=.36
seq(I(56.9),D-.7,124,C,M,1.1);add(mus,sum(pl(m,.8) for m in(48,60,64,67,72)),D-.68,.25)
rn=lambda d:hp(rng.standard_normal(int(d*sr)))*np.minimum(1,np.minimum(tt(d)/.4,(d-tt(d))/.4))
add(fx,rn(I(9.05)-I(7.35)),I(7.35),.07);add(fx,rn(I(46.3)-I(25)),I(25),.075)
v=np.fromfile('vo.f32',np.float32);vo=np.zeros(N);vo[:min(N,len(v))]=v[:N]
# nivela trechos sussurrados sem matar a emocao
env=np.sqrt(np.convolve(vo**2,np.ones(26460)/26460,'same'));vo*=np.clip((.11/np.maximum(env,.02))**.45,.8,1.9)
e2=np.minimum(1,np.convolve(np.abs(vo),np.ones(6000)/6000,'same')/.05)
o=vo+mus*.32*(1-.55*e2)+fx*.5*(1-.2*e2);o*=np.minimum(1,(D-np.arange(N)/sr)/.4);o=np.tanh(o/max(1,np.abs(vo).max())*1.0)
subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-af','loudnorm=I=-14:TP=-1.5:LRA=11','-ar','48000','-ac','2','mix.wav'],input=o.astype(np.float32).tobytes())
