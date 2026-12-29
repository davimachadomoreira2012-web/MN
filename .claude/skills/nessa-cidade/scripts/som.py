"""Trilha e efeitos 100% sintetizados aqui (sem amostras de terceiros).
uso: python som.py <pasta do vídeo>  (lê narracao.wav e eventos.json, grava trilha-final.wav)"""
import json,sys,pathlib,numpy as np,soundfile as sf,librosa
B=pathlib.Path(sys.argv[1]);R=44100;d=json.load(open(B/"eventos.json"));n=int(d["dur"]*R);mus=np.zeros(n);fx=np.zeros(n);g=np.random.default_rng(5);sec=d["sec"]
def poe(b,s,t,v):
    i=int(max(0,t)*R)
    if i<n: s=s[:n-i];b[i:i+len(s)]+=s*v
T=lambda s:np.arange(int(s*R))/R
H=lambda m:440*2**((m-69)/12)
def tom(f,s,q,h=(1,)): x=T(s);return sum(a*np.sin(2*np.pi*f*(k+1)*x) for k,a in enumerate(h))*np.exp(-q*x)*np.minimum(1,x*250)
def sino(f,s=1.2): return tom(f,s,4,(1,0,.35,0,.12))
def pluck(f,s=.5): return tom(f,s,8,(1,.5,.28,.14,.07))
def ru(s,k): return np.convolve(g.standard_normal(int(s*R)),np.ones(k)/k**.6,"same")
def sweep(a,b,s,q=0): x=T(s);f=a*(b/a)**(x/s);return np.sin(2*np.pi*np.cumsum(f)/R)*np.exp(-q*x)*np.minimum(1,x*200)*np.minimum(1,(s-x)*60)
def seq(L): 
    m=int(max(o+len(s)/R for o,s in L)*R)+2;z=np.zeros(m)
    for o,s in L: i=int(o*R);z[i:i+len(s)]+=s
    return z
magia=seq([(k*.055,sino(H(m),.9)*(.9-.05*k)) for k,m in enumerate([72,76,79,84,88,91,96])])
baque=lambda:tom(48,1.1,4.5,(1,.4))*1.2+ru(1.1,6)*np.exp(-22*T(1.1))*.25
x=T(.36);wh=ru(.36,16)*np.sin(np.pi*x/.36)**2;x=T(1.6);wind=ru(2.6,60)*np.interp(T(2.6),[0,.5,1.8,2.6],[0,1,.8,0])*(1+.4*np.sin(5*T(2.6)))
S={"infla":(sweep(180,620,.22),.28),"magia":(magia,.2),"sobe":(sweep(260,900,.5),.16),"boing":(seq([(0,sweep(150,420,.14)),(.12,sweep(420,240,.16)),(.26,sweep(240,330,.14))]),.3),"misterio":(seq([(k*.09,sino(H(m),1.6)) for k,m in enumerate([76,75,72,68])]),.16),"foguete":(ru(1.5,22)*np.interp(T(1.5),[0,.25,1.5],[0,1,0]),.42),"canto":(seq([(k*.16,tom(H(m),.4,5,(1,.3,.2))) for k,m in enumerate([76,79,83,81,84])]),.13),"erro":(seq([(0,tom(196,.22,7,(1,.6,.4))),(.18,tom(147,.4,6,(1,.6,.4)))]),.26),"ideia":(seq([(0,sino(H(84))),(.09,sino(H(91),1.4))]),.26),"martelo":(tom(330,.09,45,(1,.7,.5))+ru(.09,3)*np.exp(-70*T(.09))*.4,.42),"pop":(sweep(420,900,.07,8),.3),"para":(seq([(0,sweep(900,60,.42))]),.34),"vento":(wind,.5),"cai":(sweep(900,140,1.1),.2),"cresce":(sweep(160,1300,1.0)*np.linspace(.1,1,int(1.0*R))+ru(1.0,8)*np.linspace(0,.3,int(1.0*R)),.12),"explode":(baque(),.75),"baque":(baque(),.85),"sopro":(ru(.9,26)*np.interp(T(.9),[0,.2,.9],[0,1,0]),.4),"murcha":(sweep(520,130,1.0)*(1+.3*np.sin(70*T(1.0))),.22),"some":(seq([(k*.07,sino(H(m),.8)) for k,m in enumerate([91,88,84,79,76,72])])*.9,.18),"porta":(tom(82,.35,14,(1,.6,.4))+ru(.35,4)*np.exp(-30*T(.35))*.3,.7),"vidro":(tom(1900,.18,26,(1,0,.5))+tom(120,.18,20),.3),"racha":(np.diff(g.standard_normal(int(.5*R)+1))*np.exp(-9*T(.5)[:int(.5*R)])*(np.sin(90*T(.5)[:int(.5*R)])>0)*.5,.3),"ondas":(ru(3.4,46)*np.interp(T(3.4),[0,1.1,1.7,3.4],[0,1,.75,0])*(1+.25*np.sin(2.2*T(3.4))),.34),"grilos":(sum(np.sin(2*np.pi*f*T(2.6))*(np.sin(2*np.pi*r_*T(2.6))>.2)*(np.sin(2*np.pi*1.7*T(2.6)+f)>-.3) for f,r_ in((4300,26),(4750,31)))*np.interp(T(2.6),[0,.2,2.2,2.6],[0,1,1,0]),.035),"passo":(tom(95,.12,38,(1,.4))+ru(.12,3)*np.exp(-50*T(.12))*.35,.32),"clique":(tom(2300,.04,120)+tom(300,.06,70)[:len(T(.04))]*.8,.4),"coracao":(seq([(0,tom(58,.3,16,(1,.4))),(.2,tom(52,.34,14,(1,.4))*.8)]),.95),"relogio":(tom(1500,.05,100,(1,.4)),.16),"grave":(seq([(0,sino(H(45),2.6)),(.03,sino(H(52),2.4)*.6),(.06,sino(H(57),2.2)*.4)]),.34),"sinao":(seq([(0,sino(H(69),1.8)),(0,sino(H(76),1.5)*.5)]),.3),"sino":(seq([(0,sino(H(60),2.4)),(.02,sino(H(67),2.2)*.5)]),.3),"risca":(ru(.6,3)*np.abs(np.sin(26*T(.6))),.06),"whoosh":(wh,.3)}
for k,m in enumerate([72,74,76,79,81,84,86,88]): S[f"luz{k}"]=(sino(H(m),1.0),.24)
for t,k in d["ev"]: poe(fx,S[k][0],t,S[k][1])
bp=60/112
def alegre(a,b,forca=1,dr=1):
    k=0;t=a
    while t<b-.05:
        ac=[(48,60,64,67),(45,57,60,64),(41,57,60,65),(43,59,62,67)][k//8%4];c=k%8
        if c in(0,4): poe(mus,pluck(H(ac[0]),.6),t,.3*forca)
        if c%2 or c in(2,6): [poe(mus,pluck(H(m+12),.28),t+j*.008,.075*forca) for j,m in enumerate(ac[1:])]
        if c in(0,3,6): poe(mus,sino(H([76,79,84,81,79,76][(k//3)%6]),.5),t,.045*forca)
        if dr:
            if c in(0,4): poe(mus,tom(55,.2,14),t,.5*forca)
            if c in(2,6): poe(mus,ru(.09,2)*np.exp(-40*T(.09)),t,.05*forca)
            poe(mus,np.diff(g.standard_normal(1400))*np.exp(-110*T(1400/R+1e-6)[:1399]),t,.012*forca)
        k+=1;t+=bp/2
def pad(a,b,acs,passo,v):
    t=a;k=0
    while t<b-.05:
        s=min(passo*1.25,b-t+.3);x=T(s);e=np.minimum(1,x*2)*np.minimum(1,(s-x)*2.5)
        poe(mus,sum(np.sin(2*np.pi*H(m)*(1+z)*x) for m in acs[k%len(acs)] for z in(0,.003))*e,t,v);t+=passo;k+=1
def caixinha(a,b,ms,passo,v,s_=1.4):
    t=a;k=0
    while t<b-.2: poe(mus,sino(H(ms[k%len(ms)]),s_),t,v);t+=passo;k+=1
for a,b,clima in sec:
    if clima=="alegre": alegre(a,b)
    elif clima=="festa": alegre(a,b,1.15);pad(a,b,[(48,60,64,67),(41,57,60,65)],2.1,.02)
    elif clima=="triste": pad(a,b,[(45,57,60,64),(41,53,57,60),(43,55,59,62)],2.6,.032);caixinha(a+.4,b,[76,72,69,72,74,71,67,71],.78,.05)
    elif clima=="emocao": pad(a,b,[(48,60,64,67,72),(43,59,62,67,74),(45,60,64,69,72),(41,60,65,69,77)],2.1,.03);caixinha(a+.2,b,[72,76,79,84,79,76],bp/2*1.5,.05,.9)
    elif clima=="misterio": pad(a,b,[(45,52,57,60),(44,52,56,59)],2.4,.034);caixinha(a+.6,b,[81,76,72,71,76,69],.62,.045,1.6)
    elif clima=="fim": pad(a,b,[(33,40,45)],4,.05)
v,r=sf.read(B/"narracao.wav");v=librosa.resample(v,orig_sr=r,target_sr=R);v=np.pad(v,(0,max(0,n-len(v))))[:n];e=np.clip(np.convolve(np.abs(v),np.ones(7000)/7000,"same")/.05,0,1)
mus/=max(1e-6,np.percentile(np.abs(mus),99.7))/.34
fim=np.minimum(1,np.arange(n)[::-1]/(.6*R));m=np.tanh((v+mus*(1-.58*e)*.8+fx*.75*(1-.25*e))*fim);sf.write(B/"trilha-final.wav",m/max(1,np.abs(m).max()/.93),R,subtype="PCM_16")
