# biblioteca de sons e musica sintetizados (sem direitos autorais). Le tl.json
import numpy as np,json,subprocess
TL=json.load(open('tl.json'));D=TL['D'];HIT=TL['HIT'];sr=44100;N=int(sr*D);rng=np.random.default_rng(3);mus=np.zeros(N);fx=np.zeros(N)
W=lambda i:TL['W'][i][1]
def add(b,x,t,g=1):
    i=int(max(0,t)*sr);x=x[:max(0,N-i)];b[i:i+len(x)]+=x*g
tt=lambda d:np.arange(int(d*sr))/sr
F=lambda m:440*2**((m-69)/12)
def piano(m,d=1.8,br=.42):
    t=tt(d);return sum(np.sin(2*np.pi*F(m)*k*(1+.0004*k*k)*t)*br**(k-1)*np.exp(-t*(1.6+1.5*k)) for k in range(1,7))*np.minimum(1,t/.004)*np.minimum(1,(d-t)/.1)
def cordas(ms,t0,t1,g,at=.8):
    d=t1-t0+.5;t=tt(d);e=np.minimum(1,np.minimum(t/at,(d-t)/.5));x=0
    for m in ms:
        for q in(-.0025,0,.0028):x=x+sum(np.sin(2*np.pi*F(m)*(1+q)*k*t+q*900)/k**1.7 for k in range(1,6))
    add(mus,x*e*(1+.08*np.sin(2*np.pi*5.1*t))/3,t0,g)
def nz(d,k):t=tt(d);return rng.standard_normal(len(t))*np.exp(-t*k)
hp=lambda x:np.diff(x,prepend=0)
lp=lambda x,n:np.convolve(x,np.ones(n)/n,'same')
def vento():
    d=2.4;t=tt(d);x=lp(rng.standard_normal(len(t)),60)*7;return x*np.sin(np.pi*t/d)**2*(.7+.3*np.sin(2*np.pi*.9*t))*.55
def sumir():
    x=np.zeros(int(2.2*sr))
    for i in range(26):
        m=100-i*1.1+rng.integers(-2,3);t=tt(.7);y=np.sin(2*np.pi*F(m)*t)*np.exp(-t*7)*.13;k=int(i*.055*sr);x[k:k+len(y)]+=y
    t=tt(1.6);f=900*np.exp(-t*1.5);y=np.sin(2*np.pi*np.cumsum(f)/sr)*np.sin(np.pi*t/1.6)*.12;x[:len(y)]+=y;return x+np.pad(lp(rng.standard_normal(int(1.6*sr)),6)*np.sin(np.pi*tt(1.6)/1.6)**2*.12,(0,len(x)-int(1.6*sr)))
def brilho():
    x=np.zeros(int(1.6*sr))
    for i,m in enumerate([84,88,91,96,100]):t=tt(1);y=np.sin(2*np.pi*F(m)*t)*np.exp(-t*5)*.16;k=int(i*.07*sr);x[k:k+len(y)]+=y
    return x
def coracao():
    y=np.zeros(int(.5*sr))
    for d,g in((0,1),(.17,.7)):t=tt(.25);z=np.sin(2*np.pi*(48*t+3*(1-np.exp(-t*40))))*np.exp(-t*15)*g;k=int(d*sr);y[k:k+len(z)]+=z
    return np.tanh(y*1.8)*.9
def gaveta():
    t=tt(.55);x=lp(rng.standard_normal(len(t)),9)*np.sin(np.pi*np.minimum(1,t/.5))**.6*(.6+.4*np.sign(np.sin(2*np.pi*31*t)))*.8;k=int(.47*sr);x=np.pad(x,(0,int(.2*sr)));y=np.sin(2*np.pi*110*tt(.15))*np.exp(-tt(.15)*32);x[k:k+len(y)]+=y;return x
def papel():
    t=tt(.55);g=np.repeat(rng.random(len(t)//300+1),300)[:len(t)];return hp(rng.standard_normal(len(t)))*g**2*np.sin(np.pi*t/.55)**.5*.9
def pagina():t=tt(.28);return hp(rng.standard_normal(len(t)))*np.sin(np.pi*t/.28)**2*.6
def risco():t=tt(.13);return hp(rng.standard_normal(len(t)))*np.sin(np.pi*t/.13)*(.5+.5*np.sin(2*np.pi*70*t))*.8
def tique():t=tt(.05);return np.sin(2*np.pi*2100*t)*np.exp(-t*130)*.6+np.sin(2*np.pi*800*t)*np.exp(-t*90)*.4
def batida():
    t=tt(1.1);x=np.sin(2*np.pi*(36*t+6*(1-np.exp(-t*20))))*np.exp(-t*3)*1.3+lp(nz(1.1,9),30)*3+sum(np.sin(2*np.pi*F(m)*t) for m in(29,30,41,42))*np.exp(-t*3)*.35;return np.tanh(x*1.5)
def acordo():t=tt(1.5);return np.tanh((np.sin(2*np.pi*(44*t+5*(1-np.exp(-t*20))))*np.exp(-t*4)*1.2+sum(np.sin(2*np.pi*F(m)*t) for m in(38,44,50,56))*np.exp(-t*2)*.2)*1.4)
def subida():
    d=1.5;t=tt(d);return (sum(np.sin(2*np.pi*np.cumsum(F(50)*q*2**(t/d))/sr) for q in(1,1.06,1.5))*.12+lp(rng.standard_normal(len(t)),12)*.35)*(t/d)**2.2
def seq(ms,g,d=1,k=.3):
    x=np.zeros(int((len(ms)*g+d+.1)*sr))
    for i,m in enumerate(ms):y=piano(m,d);j=int(i*g*sr);x[j:j+len(y)]+=y*k
    return x
def soluco():t=tt(.28);return np.sin(2*np.pi*(430*t+420*t*t))*np.exp(-t*12)*np.minimum(1,t/.02)*.3
def grilo():
    t=tt(1.8);return np.sin(2*np.pi*4200*t)*(np.sin(2*np.pi*24*t)>0)*(np.sin(2*np.pi*1.7*t)>0)*.05
def pop():t=tt(.12);return np.sin(2*np.pi*((420+rng.random()*200)*t+2500*t*t))*np.exp(-t*28)*.5
def plop():t=tt(.25);return np.sin(2*np.pi*(900*t-1500*t*t))*np.exp(-t*14)*.6
def whoosh():t=tt(.3);return lp(rng.standard_normal(len(t)),14)*np.sin(np.pi*t/.3)**2
S=dict(passo=lambda:np.sin(2*np.pi*90*tt(.09))*np.exp(-tt(.09)*45)*.5+hp(nz(.09,70))*.12,vento=vento,sumir=sumir,brilho=brilho,coracao=coracao,gaveta=gaveta,papel=papel,pagina=pagina,risco=risco,tique=tique,batida=batida,acordo=acordo,subida=subida,soluco=soluco,grilo=grilo,pop=pop,plop=plop,whoosh=whoosh,
 papelzinho=lambda:pagina()*.4,ding=lambda:np.sin(2*np.pi*F(84)*tt(1))*np.exp(-tt(1)*5)*.25,grave=lambda:np.tanh(np.sin(2*np.pi*55*tt(.9))*np.exp(-tt(.9)*4)*1.2)+sum(np.sin(2*np.pi*F(m)*tt(.9)) for m in(45,46))*np.exp(-tt(.9)*4)*.2,
 triste=lambda:seq([67,63,60],.2),sinos=lambda:seq([72,76,79,84],.14,1.2,.25),range=lambda:np.sin(2*np.pi*(330*tt(1.1)+25*np.sin(2*np.pi*9*tt(1.1))/9))*np.sin(np.pi*tt(1.1)/1.1)*.16)

def soma(*x):
    n=max(map(len,x));return sum(np.pad(y,(0,n-len(y))) for y in x)
def riso():
    y=np.zeros(int(1.3*sr))
    for v in range(4):
        f0=[330,410,500,560][v];t0=.02+v*.05
        for k in range(5):
            t=tt(.13);f=f0*(1.12-.05*k);z=sum(np.sin(2*np.pi*f*h*t+3*np.sin(2*np.pi*7*t)*.2)/h**1.2*(1.6 if h in(2,3) else 1) for h in range(1,7))*np.sin(np.pi*t/.13)**2*np.exp(-k*.22);j=int((t0+k*(.17+.012*v))*sr);y[j:j+len(z)]+=z[:len(y)-j]
    return y*.09+0
def cresce():t=tt(.55);f=260*2**(t/.55*1.6);return np.sin(2*np.pi*np.cumsum(f)/sr)*np.minimum(1,(.55-t)*14)*np.minimum(1,t/.03)*.28
def puxa():t=tt(.4);return np.sin(2*np.pi*(500*t-350*t*t))*np.exp(-t*7)*.35
def canto():
    y=np.zeros(int(1.5*sr))
    for i,m in enumerate([72,76,79]):
        t=tt(.5);z=sum(np.sin(2*np.pi*F(m)*h*t+.35*h*np.sin(2*np.pi*5.5*t))/h**1.6 for h in range(1,6))*np.sin(np.pi*t/.5)**.7;j=int(i*.3*sr);y[j:j+len(z)]+=z*.16
    return y
def martelo():t=tt(.12);return (np.sin(2*np.pi*620*t)*np.exp(-t*55)+nz(.12,80)*.5)*.8
def plim():t=tt(.9);m=84+rng.choice([0,4,7,12]);return (np.sin(2*np.pi*F(m)*t)+.35*np.sin(2*np.pi*2.76*F(m)*t))*np.exp(-t*6)*.28
def fogueteS():t=tt(1.8);return lp(rng.standard_normal(len(t)),18)*3.2*np.minimum(1,t/.1)*np.exp(-t*1.1)*.6+np.sin(2*np.pi*np.cumsum(180*2**(t*1.2))/sr)*np.exp(-t*1.6)*.12
def viva():
    t=tt(1.9);n=lp(rng.standard_normal(len(t)),9)*np.minimum(1,t/.15)*np.exp(-t*1.2)
    for _ in range(50):
        k=int(rng.random()*1.6*sr);y=hp(nz(.04,110))*.8;n[k:k+len(y)]+=y[:len(n)-k]
    return n*.5
def corneta():
    y=np.zeros(int(1.1*sr))
    for i,(m,d) in enumerate([(67,.13),(72,.13),(76,.6)]):
        t=tt(d);z=sum(np.sin(2*np.pi*F(m)*h*t)/h for h in range(1,8))*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.05)*.13;j=int(i*.14*sr);y[j:j+len(z)]+=z
    return y
def murcha():t=tt(1.3);f=520*2**(-t*1.5);return np.sin(2*np.pi*np.cumsum(f*(1+.03*np.sin(2*np.pi*11*t)))/sr)*np.minimum(1,(1.3-t)*5)*.3+lp(rng.standard_normal(len(t)),5)*np.exp(-t*2)*.12
def queda():t=tt(.9);f=900*2**(-t*2.6);return np.sin(2*np.pi*np.cumsum(f)/sr)*np.minimum(1,(.9-t)*6)*.32
def onda():t=tt(1.4);return lp(rng.standard_normal(len(t)),10)*np.sin(np.pi*t/1.4)**2*.6+sum(np.sin(2*np.pi*F(m)*t) for m in(60,67,72,76))*np.sin(np.pi*t/1.4)*.09
def explode():return soma(batida()*.55,brilho()*1.2,sum(np.sin(2*np.pi*F(m)*tt(2.2)) for m in(60,64,67,72,76,79))*np.exp(-tt(2.2)*1.6)*.12)
def maquina():
    t=tt(1.1);return lp(np.sign(np.sin(2*np.pi*62*t)),20)*.12*np.minimum(1,(1.1-t)*8)+hp(rng.standard_normal(len(t)))*(np.sin(2*np.pi*9*t)>.6)*.12+np.pad(cresce(),(int(.4*sr),len(t)))[:len(t)]
S.update(riso=riso,cresce=cresce,puxa=puxa,canto=canto,martelo=martelo,plim=plim,foguete=fogueteS,viva=viva,corneta=corneta,murcha=murcha,queda=queda,onda=onda,explode=explode,maquina=maquina)
WE=lambda i:TL['W'][i][2]
for e in TL['ev']:add(fx,S[e['snd']](),e['t']-(.12 if e['snd']=='whoosh' else 0),e['g'])
def alegre(t0,t1,bpm,g,ch,dr=1,up=0):
    b=60/bpm/2;n=0
    while t0+n*b<t1-.08:
        r,cd=ch[(n//8)%len(ch)];q=n%8;t=t0+n*b
        if q in(0,4):add(mus,piano(r-(0 if q==0 else 5),.7,.5),t,.42*g);dr and add(mus,np.sin(2*np.pi*(50*tt(.2)+3*(1-np.exp(-tt(.2)*30))))*np.exp(-tt(.2)*18),t,.45*g)
        if q%2:
            for m in cd:add(mus,piano(m,.35,.35),t,.1*g)
            if dr:add(mus,hp(nz(.05,90)),t,.09*g)
        m=[4,None,7,12,None,7,9,None,7,None,4,7,None,4,2,None][n%16]
        if m is not None:add(mus,piano(72+up+m-12*(m>9),.9,.3),t,.2*g)
        n+=1
def arp(t0,t1,ch,b,g,up=0):
    n=0
    while t0+n*b<t1-.1:
        c=ch[(n//6)%len(ch)];add(mus,piano([c[1],c[2],c[3],c[2]+12,c[3],c[2]][n%6]+up),t0+n*b,g*(1.15 if n%6==0 else .8))
        if n%6==0:add(mus,piano(c[0],2.6),t0+n*b,g*.9)
        n+=1
