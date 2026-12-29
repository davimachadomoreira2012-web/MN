import json,subprocess,numpy as np,math
sr=44100
a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','vo.mp3','-ar',str(sr),'-ac','1','-f','f32le','-'],capture_output=True).stdout,np.float32)
w=[list(x) for x in json.load(open('words.json'))];old=json.load(open('old.json'))
i=[x[0] for x in w].index('vim');w[i:i+1]=[['vi',w[i][1],57.72],['um',57.72,57.88]]
i=[x[0] for x in w].index('Que',i);w[i:i+2]=[['Quer',w[i][1],w[i+1][2]]]
assert len(w)==len(old)
def ix(s,n=0):return [k for k,x in enumerate(old) if x[0]==s][n]
# pausas para o som contar a historia
P=[(ix('raio.'),.65),(ix('Vazio.'),.4),(ix('chorando.'),.55),(ix('sumiu.'),.35),(ix('Barbante.'),.75)]
out=[];pos=0;sh=np.zeros(len(w))
for k,d in P:
    lo,hi=int(w[k][2]*sr)-int(.08*sr),int(w[k+1][1]*sr)+int(.03*sr);hi=max(hi,lo+int(.15*sr))
    e=np.convolve(np.abs(a[lo:hi]),np.ones(900)/900,'same');c=lo+int(np.argmin(e[450:-450]))+450
    x=a[pos:c].copy();f=min(400,len(x));x[-f:]*=np.linspace(1,0,f);out+= [x,np.zeros(int(d*sr),np.float32)];pos=c;sh[k+1:]+=d
out.append(a[pos:]);v=np.concatenate(out)
W=[[o[0],round(x[1]+s,3),round(x[2]+s,3)] for o,x,s in zip(old,w,sh)]
A=[0];B=[0]
for o,n in zip(old,W):
    if o[1]>A[-1]+.02 and n[1]>B[-1]+.02:A.append(o[1]);B.append(n[1])
D=round(len(v)/sr+1.3,2);A.append(A[-1]+D-B[-1]);B.append(D)
I=lambda t:float(np.interp(t,A,B))
ev=[]
def E(t,snd,g=1,txt=None,x=540,y=700,z=130,c='#ffe14d',abs_=False):ev.append(dict(t=round(t if abs_ else I(t),3),snd=snd,g=g,txt=txt,x=x,y=y,z=z,c=c))
for k in range(5):E(.05+k*.08,'pop',.5)
E(4.28,'slide',.8);E(6.68,'ding',.8);E(6.68,'up',.6);E(8.4,'plim',.7,'plim',330,900,70,'#cfe8ff');E(8.7,'plim',.7,'plim',790,1010,70,'#cfe8ff')
E(10.72,'trovao',1.5,'CABUM!',540,330,210)
E(11.95,'pop',.8);E(13.0,'erro',1);E(14.5,'pop',.7);E(16.42,'pop',.8);E(16.42,'slide',.4)
E(21.9,'pop',.7);E(22.95,'triste',1)
for k in range(6):E(24.75+k*.25,'whoosh',.35)
E(26.05,'trovao',.8);E(26.52,'boom',1.2,'BRUUUM!',540,1000,170,'#c9c4ff')
for k in range(8):E(27.62+k*.15,'passo',.55)
E(28.1,'trovao',.6)
for k in range(5):E(30.22+k*.52,'trovao',.7,['CRAC!','ERROU!','CRAC!','ERROU!','CRAC!'][k],[215,850,215,850,240][k],[900,840,930,850,900][k],92)
k=math.ceil(30.3/(math.pi/7))
while k*math.pi/7<34.6:E(k*math.pi/7,'passo',.6);k+=1
E(35.95,'soluco',.8);E(36.4,'soluco',.6);E(37.72,'pop',.6)
E(43.46,'pop',.7);E(46.46,'arco',1);E(47.04,'plim',.8);E(48.08,'viva',.9);E(48.08,'prato',.7)
E(50.42,'boom',.8);E(51.6,'range',.6);E(52.6,'range',.6);E(54.2,'revela',1.2,'!!!',250,300,200,'#ff4d6d');E(55.2,'xiu',.5);E(56.9,'pop',.9);E(57.32,'prato',.5);E(57.6,'pop',.8)
cuts=[4.22,5.32,7.3,9.08,11.55,14.36,15.3,18.45,23.52,27.55,28.92,30.22,32.82,34.66,36.62,38.5,41.36,44.9,47.75,49.95,51.28,55.05,56.9]
for c in cuts:E(c,'whoosh',.5)
n=int(D*30)+2;vv=np.pad(v,(0,max(0,int((n+2)*sr/30)-len(v))));amp=[float(np.sqrt((vv[int(k*sr/30):int((k+1)*sr/30)]**2).mean())) for k in range(n)]
json.dump(dict(D=D,A=A,B=B,W=W,ev=ev,cuts=[I(c) for c in cuts],amp=amp),open('tl.json','w'),ensure_ascii=False);v.astype(np.float32).tofile('vo.f32')
print('D',D,'eventos',len(ev))
