<!doctype html><meta charset=utf-8><body style="margin:0;background:#000"><canvas id=c width=1080 height=1920></canvas><script>
const W=1080,H=1920;let c=document.getElementById('c').getContext('2d');
const INK='#1d1a26';const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),P=(t,a,b)=>cl((t-a)/(b-a)),L=(a,b,p)=>a+(b-a)*p;
const eo=p=>1-Math.pow(1-p,3),io=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,bk=p=>p<=0?0:p>=1?1:1+2.7*Math.pow(p-1,3)+1.7*Math.pow(p-1,2);
const R=i=>{let x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
function G(y0,y1,...cs){const g=c.createLinearGradient(0,y0,0,y1);cs.forEach((k,i)=>g.addColorStop(i/(cs.length-1),k));return g}
function S(w=9,k=INK){c.lineWidth=w;c.strokeStyle=k;c.lineCap=c.lineJoin='round';c.stroke()}
function el(x,y,rx,ry,f,w=9,rot=0){c.beginPath();c.ellipse(x,y,Math.max(rx,0),Math.max(ry,0),rot,0,7);if(f){c.fillStyle=f;c.fill()}if(w)S(w)}
function rr(x,y,w,h,r,f,lw=9){c.beginPath();c.roundRect(x,y,w,h,r);if(f){c.fillStyle=f;c.fill()}if(lw)S(lw)}
function po(pts,f,w=9){c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();if(f){c.fillStyle=f;c.fill()}if(w)S(w)}
function ln(pts,w,k=INK){c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));S(w,k)}
function T(s,x,y,z,f='#fff',o=INK,ow=0,al='center',font='900'){c.font=`${font} ${z}px Inter`;c.textAlign=al;c.textBaseline='middle';if(ow){c.lineWidth=ow;c.strokeStyle=o;c.lineJoin='round';c.strokeText(s,x,y)}c.fillStyle=f;c.fillText(s,x,y)}
function at(x,y,s,r,fn,sy){c.save();c.translate(x,y);c.rotate(r||0);c.scale(s,sy??Math.abs(s));fn();c.restore()}
const sh=(x,y,rx)=>{c.fillStyle='rgba(20,10,40,.25)';c.beginPath();c.ellipse(x,y,rx,rx*.16,0,0,7);c.fill()};
// person: origin at feet
function person(x,y,s,o={}){o={skin:'#f2c7a0',shirt:'#e4573d',pants:'#34406b',hair:'#3a2418',style:'short',mouth:'smile',eyes:'open',aL:.5,aR:.5,look:0,bob:0,...o};
 sh(x,y,110*Math.abs(s));at(x,y,s,o.rot||0,()=>{
 ln([[-34,-130],[-38,-12]],40);ln([[34,-130],[38,-12]],40);ln([[-34,-130],[-38,-20]],24,o.pants);ln([[34,-130],[38,-20]],24,o.pants);
 el(-48,-8,34,16,'#2a2030',6);el(48,-8,34,16,'#2a2030',6);
 c.translate(0,o.bob*-10);
 const arm=(d,a)=>{const sx=62*d,sy=-248,ex=sx+Math.sin(a)*78*d,ey=sy+Math.cos(a)*78,hx=ex+Math.sin(a+.35)*62*d,hy=ey+Math.cos(a+.35)*62;ln([[sx,sy],[ex,ey],[hx,hy]],42);ln([[sx,sy],[ex,ey],[hx,hy]],26,o.shirt);el(hx,hy,24,24,o.skin,7)};
 if(!o.front){arm(-1,o.aL);arm(1,o.aR)}
 if(o.dress){po([[-58,-280],[58,-280],[112,-95],[-112,-95]],o.shirt)}else rr(-76,-285,152,170,50,o.shirt);
 if(o.suit){po([[-28,-283],[28,-283],[0,-190]],'#fff',6);po([[-10,-270],[10,-270],[14,-205],[0,-190],[-14,-205]],o.tie||'#c33',5)}
 if(o.robe){rr(-92,-285,184,215,46,'#26222f');po([[-26,-283],[26,-283],[0,-215]],'#fff',6)}
 if(o.front){arm(-1,o.aL);if(!o.noR)arm(1,o.aR)}
 const hy=-385;
 if(o.style=='long'){c.beginPath();c.moveTo(-118,hy+110);c.quadraticCurveTo(-150,hy-125,0,hy-128);c.quadraticCurveTo(150,hy-125,118,hy+110);c.closePath();c.fillStyle=o.hair;c.fill();S()}
 el(0,hy,104,108,o.skin);
 c.save();c.beginPath();c.ellipse(0,hy,100,104,0,0,7);c.clip();el(34,hy+44,120,120,'rgba(255,255,255,.12)',0);
 if(o.style!='bald'){c.fillStyle=o.hair;c.beginPath();c.moveTo(-130,hy-150);c.lineTo(130,hy-150);c.lineTo(130,hy-30);c.quadraticCurveTo(70,hy-30,40,hy-68);c.quadraticCurveTo(-20,hy-30,-130,hy-22);c.closePath();c.fill();S(7)}
 c.restore();el(0,hy,104,108,null);
 if(o.hat){el(0,hy-72,150,24,o.hat);c.beginPath();c.moveTo(-86,hy-78);c.quadraticCurveTo(-80,hy-172,0,hy-160);c.quadraticCurveTo(80,hy-172,86,hy-78);c.closePath();c.fillStyle=o.hat;c.fill();S();ln([[-82,hy-92],[82,hy-92]],16,'#1d1a26')}
 const lx=o.look*14;
 for(const d of[-1,1]){const ex=d*38+lx;
  if(o.eyes=='shock'){el(ex,hy-2,31,37,'#fff',7);el(ex,hy-2,9,9,INK,0)}
  else if(o.eyes=='closed'){c.beginPath();c.arc(ex,hy+4,17,Math.PI,0);S(8)}
  else{el(ex,hy,13,19,INK,0);el(ex+4,hy-7,5,6,'#fff',0)}
  if(o.brow=='mad')ln([[ex-22,hy-38+(d<0?-10:12)],[ex+22,hy-38+(d<0?12:-10)]],9);if(o.brow=='up')ln([[ex-20,hy-52],[ex+20,hy-54]],8)}
 if(o.glasses){for(const d of[-1,1])el(d*38+lx,hy,32,30,'rgba(200,235,255,.35)',7);ln([[-8+lx,hy],[8+lx,hy]],7)}
 const my=hy+48;c.beginPath();
 if(o.mouth=='smile'){c.arc(lx,my-8,26,.25,Math.PI-.25);S(8)}
 else if(o.mouth=='sad'){c.arc(lx,my+22,24,Math.PI+.3,-.3);S(8)}
 else if(o.mouth=='O')el(lx,my+8,24,32,'#6d1626',7);
 else if(o.mouth=='open'){c.moveTo(lx-32,my-8);c.quadraticCurveTo(lx,my+56,lx+32,my-8);c.closePath();c.fillStyle='#7a1a2c';c.fill();S(7)}
 else ln([[lx-20,my+4],[lx+20,my+4]],8);
 if(o.blush)for(const d of[-1,1])el(d*68+lx,hy+30,15,9,'rgba(240,90,90,.45)',0);
 if(o.stache)el(lx,my-12,36,11,o.hair,5)})}
function sky(a,b,d){c.fillStyle=G(0,H,a,b,d||b);c.fillRect(-200,-200,W+400,H+400)}
function cloud(x,y,s){at(x,y,s,0,()=>{c.fillStyle='rgba(255,255,255,.85)';for(const[a,b,r]of[[-70,0,46],[0,-26,66],[76,0,50],[0,16,60]]){c.beginPath();c.arc(a,b,r,0,7);c.fill()}})}
function city(y,off,k,a=1,seed=0){c.globalAlpha=a;for(let i=-1;i<11;i++){const h=200+R(i+seed)*360,x=i*125-(off%125),w=112;const id=i+Math.floor(off/125);const hh=200+R(id+seed)*360;rr(x,y-hh,w,hh+20,6,k,0);c.fillStyle='rgba(255,236,170,.55)';for(let r=0;r<hh/62-1;r++)for(let q=0;q<3;q++)if(R(id*31+r*7+q+seed)>.35)c.fillRect(x+16+q*30,y-hh+24+r*60,18,28)}c.globalAlpha=1}
function hills(y){c.beginPath();c.moveTo(-100,y);c.quadraticCurveTo(120,y-60,250,y-180);c.quadraticCurveTo(330,y-520,430,y-470);c.quadraticCurveTo(520,y-420,560,y-160);c.quadraticCurveTo(700,y-250,820,y-150);c.quadraticCurveTo(950,y-60,1200,y);c.closePath();c.fillStyle=G(y-500,y,'#4b8f6a','#2d6a55');c.fill();S(8)}
function conf(t,n=70,a=0){const K=['#ffd23f','#ff5d5d','#36c98f','#4aa8ff','#ff8ad4'];for(let i=0;i<n;i++){const v=300+R(i)*350,y=((R(i+50)*1900+(t-a)*v)%2100)-100;at(R(i+9)*W+Math.sin(t*3+i)*30,y,1,t*4+i,()=>{c.fillStyle=K[i%5];c.fillRect(-11,-7,22,14)})}}
function heart(x,y,s,a=1){c.globalAlpha=a;at(x,y,s,0,()=>{c.beginPath();c.moveTo(0,34);c.bezierCurveTo(-70,-14,-36,-62,0,-24);c.bezierCurveTo(36,-62,70,-14,0,34);c.fillStyle='#ff4d6d';c.fill();S(7)});c.globalAlpha=1}
function sign(x,y,w,h,s,z,f='#fff3d6',k='#c0392b',r=0,sc=1){at(x,y,sc,r,()=>{c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.roundRect(-w/2+10,-h/2+14,w,h,22);c.fill();rr(-w/2,-h/2,w,h,22,f);T(s,0,4,z,k)})}
function truck(x,y,t,o={}){sh(x,y+6,430);const b=Math.sin(t*22)*4;c.save();c.translate(x,y+b);
 rhino(-90,-150,.82,{t,blink:o.sleep,look:1,mouth:o.sleep?'smile':o.mouth||'open',head:Math.sin(t*5)*.03});
 rr(-385,-170,560,50,8,'#a8683a');for(let i=0;i<6;i++)ln([[-372+i*106,-165],[-372+i*106,-300]],24),ln([[-372+i*106,-165],[-372+i*106,-300]],10,'#c98650');ln([[-376,-240],[162,-240]],24);ln([[-376,-240],[162,-240]],10,'#c98650');
 c.beginPath();c.moveTo(180,-110);c.lineTo(180,-350);c.quadraticCurveTo(180,-372,205,-372);c.lineTo(300,-372);c.quadraticCurveTo(330,-370,350,-262);c.lineTo(420,-246);c.quadraticCurveTo(440,-240,440,-210);c.lineTo(440,-110);c.closePath();c.fillStyle=G(-370,-100,'#3fb5c9','#1f7f97');c.fill();S();
 po([[210,-345],[292,-345],[318,-262],[210,-262]],'#d8f3ff',8);el(262,-300,24,26,'#c98d62',6);rr(425,-195,24,40,8,'#ffe58a',6);
 c.restore();for(const wx of[-270,-130,320])at(x+wx,y-58,1,t*12*(o.dir||1),()=>{el(0,0,62,62,'#2a2733');el(0,0,28,28,'#cfd3dc',7);ln([[-20,0],[20,0]],6);ln([[0,-20],[0,20]],6)})}
function road(y,t,v){c.fillStyle='#565266';c.fillRect(-200,y,W+400,H);ln([[-200,y],[W+200,y]],9);for(let i=-1;i<7;i++){c.fillStyle='#ffe9a8';c.fillRect(((i*230-t*v)%1610+1610)%1610-230,y+105,130,20)}}
function floor(y,a,b){c.fillStyle=G(y,H,a,b);c.fillRect(-200,y,W+400,H-y+200);ln([[-200,y],[W+200,y]],9)}
const cam=(t,a,b,z0,z1,fx=540,fy=900,shk=0)=>{const z=L(z0,z1,io(P(t,a,b)));c.translate(fx+(shk?Math.sin(t*90)*shk:0),fy+(shk?Math.cos(t*77)*shk:0));c.scale(z,z);c.translate(-fx,-fy)};
const CR=[['#e4573d','long','#f2c7a0','#3a2418'],['#3f7fd1','short','#8d5a3b','#1c1410'],['#f0b429','short','#d9a074','#5a3a1c'],['#7b52ab','long','#6f4530','#16100c'],['#2f9e6e','short','#f2c7a0','#a8652c']];
function crowd(y,s,t,o={}){for(let i=0;i<5;i++){const q=CR[i];person(110+i*215,y+(i%2)*46,s,{shirt:q[0],style:q[1],skin:q[2],hair:q[3],dress:q[1]=='long',bob:Math.abs(Math.sin(t*6+i*1.3))*(o.j??3),aL:o.a??2.6,aR:o.a??2.6,mouth:'open',...o.p})}}

const cy=(b,f)=>{c.beginPath();for(const[a,d,r]of[[-95,10,58],[-40,-34,70],[42,-40,76],[100,8,58],[0,24,70]]){c.moveTo(a+r,d);c.arc(a,d,r+b,0,7)}c.fillStyle=f;c.fill()};
function nuv(x,y,s,m,t,o={}){const by=Math.sin(t*2.6+x*.01)*9;at(x,y+by,s,o.r||0,()=>{
 if(m=='sol'){at(62,-62,1,t*.7,()=>{for(let i=0;i<10;i++){const a=i*Math.PI/5;ln([[Math.cos(a)*88,Math.sin(a)*88],[Math.cos(a)*118,Math.sin(a)*118]],20);ln([[Math.cos(a)*88,Math.sin(a)*88],[Math.cos(a)*118,Math.sin(a)*118]],10,'#ffb52e')}});el(62,-62,76,76,'#ffd23f')}
 if(m=='chuva')for(let i=0;i<9;i++){const q=(t*1.7+R(i))%1;ln([[-110+i*28,70+q*210],[-114+i*28,104+q*210]],10,`rgba(70,150,240,${1-q*.7})`)}
 if(m=='raio'&&(o.b??Math.sin(t*11)>-.2))po([[10,50],[-46,160],[-6,160],[-34,262],[62,128],[18,128],[50,50]],'#ffe14d',9);
 const f={sol:'#ffffff',chuva:'#9fb3cc',raio:'#5b5870',neutro:'#eef3fb',falso:'#ffffff'}[m];cy(9,INK);cy(0,f);
 c.save();c.globalAlpha=.16;c.fillStyle='#233';c.beginPath();c.ellipse(0,64,130,26,0,0,7);c.fill();c.restore();
 if(!o.nf){for(const d of[-1,1]){if(m=='sol'){c.beginPath();c.arc(d*30,4,12,Math.PI,0);S(7)}else el(d*30,2,8,11,INK,0);if(m=='raio')ln([[d*30-16,-14+(d<0?-7:7)],[d*30+16,-14+(d<0?7:-7)]],7)}c.beginPath();if(m=='sol'||m=='neutro')c.arc(0,16,13,.2,2.9);else c.arc(0,38,13,3.4,6);S(6)}})}
const ps=(x,y,s,m,t,o={},k={})=>{nuv(x,y-(690)*Math.abs(s),Math.abs(s)*.86,m,t+x,k);person(x,y,s,o)};
const EU={shirt:'#ffc531',hair:'#c4511f',skin:'#f2c7a0',pants:'#3a5a8c'};
const eu=(x,y,s,o={})=>{person(x,y,s,{...EU,...o});at(x,y,s,o.rot||0,()=>{const b=(o.bob||0)*-10;c.beginPath();c.moveTo(-98,-425+b);c.quadraticCurveTo(-128,-470+b,-104,-500+b);c.quadraticCurveTo(-84,-484+b,-74,-478+b);c.quadraticCurveTo(-78,-520+b,-46,-538+b);c.quadraticCurveTo(-36,-512+b,-26,-502+b);c.quadraticCurveTo(-14,-546+b,30,-548+b);c.quadraticCurveTo(24,-518+b,34,-502+b);c.quadraticCurveTo(62,-524+b,92,-508+b);c.quadraticCurveTo(78,-484+b,84,-468+b);c.quadraticCurveTo(108,-462+b,100,-420+b);c.quadraticCurveTo(60,-462+b,0,-462+b);c.quadraticCurveTo(-60,-462+b,-98,-425+b);c.closePath();c.fillStyle='#c4511f';c.fill();S(8)})};
const NN=[['#e4573d','long','#f2c7a0','#3a2418','sol'],['#3f7fd1','short','#8d5a3b','#1c1410','neutro'],['#b45ac0','long','#d9a074','#5a3a1c','chuva'],['#4a5a4a','bald','#6f4530','#16100c','raio'],['#2f9e6e','short','#f2c7a0','#8a5a2c','sol']];
const MO={sol:'open',neutro:'smile',chuva:'sad',raio:'flat'};
const np=(i,e={})=>{const q=NN[i%5];return{shirt:q[0],style:q[1],skin:q[2],hair:q[3],dress:q[1]=='long',mouth:MO[q[4]],brow:q[4]=='raio'?'mad':0,...e}};
function rua(t,v=0,k='#86c8f0',k2='#fdf0d5'){sky(k,k2);const C=['#f28f79','#7cc7b2','#f6c667','#9aa8e6','#e79ac0'];for(let i=-1;i<6;i++){const x=i*250-((v*t)%250)+0,id=i+Math.floor(v*t/250),h=430+R(id+3)*200;rr(x,1180-h,244,h+10,8,C[((id%5)+5)%5]);po([[x-12,1180-h],[x+122,1070-h],[x+256,1180-h]],'#8c4a4a');rr(x+30,1240-h,72,92,8,'#d8f3ff',7);rr(x+142,1240-h,72,92,8,'#d8f3ff',7);rr(x+82,1040,82,140,[40,40,0,0],'#6b4630',7)}
 floor(1180,'#d8c7a6','#b09a77');ln([[-200,1240],[1300,1240]],6,'rgba(60,40,20,.35)')}
function temp(t,p=1){sky('#23233f','#4c4a6e','#3b3a58');c.fillStyle='rgba(120,140,190,.12)';for(let i=0;i<9;i++){c.beginPath();c.ellipse(540+Math.sin(t+i)*60,200+i*110,900-i*60,60,0,0,7);c.fill()}
 for(let i=0;i<60;i++){const q=(t*2.2+R(i))%1;const x=R(i+70)*1300-60-q*120,y=q*2000;ln([[x,y],[x-10,y+56]],5,'rgba(150,190,255,.45)')}}
function gig(t,s=1,y=260){at(540,y,3.3*s,0,()=>{nuv(0,0,1,'raio',t,{})})}
const raio=(x,y0,y1,w=1)=>{const p=[];for(let i=0;i<=6;i++)p.push([x+(i%2?60:-50)*w*(i==6?0:1),L(y0,y1,i/6)]);ln(p,40,'rgba(255,240,140,.35)');ln(p,24,INK);ln(p,13,'#ffe14d')};
const TALK=()=>TL&&(TL.amp[Math.round(RT*30)]||0)>.045;
const fl=(t,a,d=.14)=>{if(t>=a&&t<a+d){c.fillStyle=`rgba(255,255,255,${.75*(1-(t-a)/d)})`;c.fillRect(-300,-300,1800,2600)}};
const bal=(x,y,w,h,s,z,p=1,d=-1)=>at(x,y,p,0,()=>{po([[d*w*.2,h/2-8],[d*w*.32,h/2+62],[d*w*.02,h/2-8]],'#fff');rr(-w/2,-h/2,w,h,34,'#fff');c.fillStyle='#fff';c.fillRect(d>0?w*.03:-w*.19,h/2-14,w*.16,12);T(s,0,4,z,INK)});
const tear=(x,y,s,t)=>{for(const d of[-1,1]){const q=(t*1.3+(d>0?.5:0))%1;el(x+d*50*s,y-(355-q*95)*s,10*s,15*s,'#5db7ff',4)}};
const menina={style:'long',shirt:'#ff8ab5',dress:1,hair:'#5a2f1c',skin:'#f2c7a0'};
const laco=(x,y,s)=>at(x+60*s,y-485*s,s,.2,()=>{po([[0,0],[-52,-32],[-52,32]],'#ff4d6d',7);po([[0,0],[52,-32],[52,32]],'#ff4d6d',7);el(0,0,15,15,'#ff4d6d',7)});
const prefe=(x,y,s,o={})=>{person(x,y,s,{suit:1,shirt:'#4b2f6b',tie:'#ffd23f',skin:'#f2c7a0',hair:'#6b6470',style:'bald',stache:1,...o});at(x,y,s,0,()=>{rr(-96,-498,192,26,10,'#26222f');rr(-66,-630,132,136,10,'#26222f');rr(-66,-530,132,26,0,'#ffd23f',6);c.save();c.beginPath();c.roundRect(-76,-285,152,170,50);c.clip();c.restore()})};
const falsa=(x,y,s,t,str)=>at(x,-200,1,Math.sin(t*2.3)*.045,()=>{if(str){ln([[0,-300],[0,y+200-70*s]],11);ln([[0,-300],[0,y+200-70*s]],5,'#e9d3a0');el(0,y+200-96*s,13,17,'#e9d3a0',5)}nuv(0,y+200,s,'sol',0,{})});
const w=i=>TL.W[i][1],we=i=>TL.W[i][2],ev=id=>TL.ev.find(e=>e.id==id).t;
const OFF=[];let dep=0;
// desenha um grupo como uma camada so (transparencia, borrao, silhueta)
function layer(al,fn,f){if(al<=.003)return;const o=c;if(!OFF[dep]){const q=document.createElement('canvas');q.width=W;q.height=H;OFF[dep]=q.getContext('2d')}const n=OFF[dep];n.setTransform(1,0,0,1,0,0);n.clearRect(0,0,W,H);n.setTransform(o.getTransform());n.save();dep++;c=n;fn();c=o;dep--;n.restore();o.save();o.setTransform(1,0,0,1,0,0);o.globalAlpha=al;if(f)o.filter=f;o.drawImage(n.canvas,0,0);o.restore()}
const FALA=k=>{const q=TL.W.find(q=>RT>=q[1]-.05&&RT<q[2]+.1);return q&&q[3]==k&&(TL.amp[Math.round(RT*30)]||0)>.04};
const PE={shirt:'#2fa58e',hair:'#4a2c18',skin:'#eebb91',pants:'#3a4a78'};
const pe=(x,y,s,o={})=>{person(x,y,s,{...PE,...o});at(x,y,s,o.rot||0,()=>{c.translate(0,(o.bob||0)*-10);
 if(o.back){el(0,-388,101,105,PE.hair,0);el(0,-385,104,108,null)}
 c.beginPath();c.moveTo(-40,-484);c.quadraticCurveTo(-36,-540,14,-545);c.quadraticCurveTo(-2,-516,18,-500);c.quadraticCurveTo(36,-530,62,-526);c.quadraticCurveTo(46,-500,52,-474);c.closePath();c.fillStyle=PE.hair;c.fill();S(8);c.fillRect(-34,-486,82,14);
 if(!o.back){const p=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?13:30;p.push([Math.cos(a)*r,-200+Math.sin(a)*r])}po(p,'#ffd23f',6)}})};
const ma=(x,y,s,o={})=>person(x,y,s,{style:'long',shirt:'#9a6bd0',dress:1,hair:'#6b3a22',skin:'#eebb91',blush:1,...o});
const pa=(x,y,s,o={})=>{const fc=o.face??1;person(x,y,s,{shirt:'#c8443c',hair:'#33200f',skin:'#e3ab7e',pants:'#4a4038',...o});at(x,y,s,o.rot||0,()=>{c.translate(0,(o.bob||0)*-10);
 c.save();c.beginPath();c.ellipse(0,-385,100,104,0,0,7);c.clip();c.beginPath();c.arc(0,-388,96,.12,Math.PI-.12);c.lineWidth=44;c.strokeStyle='#33200f';c.lineCap='butt';c.stroke();if(fc<1){c.globalAlpha=1-fc;c.fillStyle='#e9cbb0';c.beginPath();c.moveTo(-130,-403);c.quadraticCurveTo(-20,-411,40,-449);c.quadraticCurveTo(70,-411,130,-411);c.lineTo(130,-270);c.lineTo(-130,-270);c.closePath();c.fill();c.globalAlpha=1}c.restore();
 el(0,-385,104,108,null);ln([[-30,-270],[-30,-150]],6,'rgba(60,0,0,.35)');ln([[30,-270],[30,-150]],6,'rgba(60,0,0,.35)');ln([[-66,-225],[66,-225]],6,'rgba(60,0,0,.35)')})};
// foto polaroide do pai
function foto(x,y,s,r,fc=1,al=1,who){at(x,y,s,r,()=>{c.fillStyle='rgba(0,0,0,.28)';c.fillRect(-182,-202,384,444);rr(-190,-215,380,440,10,'#fffaf0',9);c.save();c.beginPath();c.rect(-160,-185,320,310);c.clip();c.fillStyle=G(-185,125,'#bfe3ea','#f3e3bd');c.fillRect(-170,-190,340,330);
 if(al>0)layer(al,()=>{c.beginPath();c.rect(-160,-185,320,310);c.clip();(who||((q)=>pa(0,430,1.13,{mouth:'smile',eyes:'closed',face:q})))(fc)});c.restore();c.beginPath();c.rect(-160,-185,320,310);S(6)})}
const outra=i=>()=>person(0,430,1.13,np(i,{mouth:'smile',brow:0}));
const NM=['ANA','LÉO','BIA','RUI','CAIO'];
const po2=(t,n=26,k='255,240,190')=>{for(let i=0;i<n;i++){const x=R(i)*1200-60+Math.sin(t*.7+i)*50,y=((R(i+30)*1700-t*(14+R(i)*24))%1700+1700)%1700;c.fillStyle=`rgba(${k},${.15+.35*Math.abs(Math.sin(t+i))})`;c.beginPath();c.arc(x,y,4+R(i+60)*6,0,7);c.fill()}};
// cacos magicos subindo quando alguem some
const magia=(t,a,x,y,sx,sy,n=60)=>{const q=t-a;if(q<0||q>2.4)return;for(let i=0;i<n;i++){const d=q-R(i)*.8;if(d<0||d>1.5)continue;at(x+(R(i+9)-.5)*sx+Math.sin(d*4+i)*40+d*90,y+(R(i+5)-.5)*sy-d*d*260-d*60,1-d/1.5,d*4+i,()=>{c.fillStyle=['#fff3b0','#9fe8ff','#ffd23f'][i%3];c.fillRect(-13,-13,26,26)})}};
const lua=(x,y,r)=>{c.fillStyle='rgba(255,245,200,.14)';for(const k of[2.3,1.6]){c.beginPath();c.arc(x,y,r*k,0,7);c.fill()}el(x,y,r,r,'#fff3c9',8);el(x-r*.3,y-r*.2,r*.17,r*.17,'#ecdca8',0);el(x+r*.3,y+r*.3,r*.12,r*.12,'#ecdca8',0)};
const luz=(x,y,r,k='255,220,140',a=.6)=>{const g=c.createRadialGradient(x,y,10,x,y,r);g.addColorStop(0,`rgba(${k},${a})`);g.addColorStop(1,`rgba(${k},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)};
const janela=(x,y,n)=>{rr(x,y,250,330,12,n?'#22305e':'#a9e0f5',12);if(n){el(x+165,y+90,34,34,'#fff3c9',0);for(let i=0;i<6;i++)el(x+30+R(i)*190,y+40+R(i+9)*240,4,4,'#fff',0)}else{el(x+70,y+230,70,30,'#fff',0);el(x+130,y+215,60,36,'#fff',0)}ln([[x+125,y],[x+125,y+330]],10);ln([[x,y+165],[x+250,y+165]],10)};
function sala(t,n=0){c.fillStyle=n?G(0,1300,'#27264d','#4b3f6e'):G(0,1300,'#f6c98f','#fbe6bf');c.fillRect(-300,-300,1700,2500);for(let i=0;i<9;i++){c.fillStyle=n?'rgba(255,255,255,.03)':'rgba(255,255,255,.22)';c.fillRect(i*150-40,-300,60,1700)}floor(1310,n?'#4a3553':'#c78a57',n?'#2a1f38':'#8b5836');janela(90,330,n)}
const sofa=(x,y,k='#5d8fc9')=>{rr(x-330,y-330,660,280,60,k);rr(x-380,y-210,120,210,50,k);rr(x+260,y-210,120,210,50,k);rr(x-270,y-150,540,140,30,k)};
function quarto(t){sala(t,1);c.fillStyle='rgba(120,150,255,.08)';po([[90,660],[340,660],[760,1920],[200,1920]],'rgba(150,175,255,.10)',0)}
const maos=(x,y,s,k,tr=0)=>{for(const d of[-1,1])at(x+d*250*s+Math.sin(RT*50+d)*tr,y+120*s,s,d*-.25,()=>{rr(d>0?-10:-130,20,140,620,60,k||PE.shirt);el(0,20,86,78,PE.skin,9);for(let i=0;i<4;i++)rr(-d*98-(d>0?0:0)-(d>0?10:-10)-(d<0?0:0)+(d>0?0:-96),-46+i*36,96,36,18,PE.skin,7)})};
function carta(x,y,s,r,n,o={}){at(x,y,s,r,()=>{c.fillStyle='rgba(0,0,0,.35)';c.fillRect(-330,-440,700,940);po([[-350,-470],[340,-480],[352,470],[-340,480]],'#f7e8c4',10);c.save();c.beginPath();c.rect(-340,-470,680,940);c.clip();c.fillStyle='rgba(180,120,50,.13)';c.beginPath();c.arc(260,-380,170,0,7);c.arc(-270,410,130,0,7);c.fill();
 if(o.top)T(o.top,-290,-385,84,'#4a2a1a',INK,0,'left','italic 700');
 for(let i=0;i<n;i++){const a=cl(n-i),y0=-270+i*92,L0=(o.last&&i>=6?0:1)*(420+R(i+4)*160);c.beginPath();for(let q=0;q<=L0*a;q+=9)c.lineTo(-290+q,y0+Math.sin(q*.11+i)*13+Math.sin(q*.31+i*2)*9);S(8,'#6b4430')}
 if(o.fn)o.fn();c.restore()})}
const env=(x,y,s,r,ab=0)=>at(x,y,s,r,()=>{c.fillStyle='rgba(0,0,0,.3)';c.fillRect(-285,-175,590,390);if(ab>0)at(0,-150-ab*230,.8,0,()=>{rr(-300,-60,600,330,8,'#f7e8c4');for(let i=0;i<3;i++)ln([[-240,-10+i*60],[200-i*50,-10+i*60]],8,'#a98a6a')});rr(-300,-190,600,390,14,'#e9cf9c',10);
 if(ab<=0){po([[-300,-190],[300,-190],[0,50]],'#dcbd84',9);el(0,20,52,52,'#c0392b',8);heart(0,28,.55)}else ln([[-300,-186],[-60,30],[60,30],[300,-186]],8);T('PARA O PEDRO',0,122,44,'#5a3420')});
const caiu=(x,y,s,t,fl2=1)=>{for(const d of[-1,1]){const q=(t*.9+(d>0?.5:0))%1;el(x+d*46*s,y-(355-q*110)*s,11*s,17*s,'#6cc3ff',4)}};
const mural=(t,q)=>{c.fillStyle=G(0,H,'#8fc7d8','#d8ecdf');c.fillRect(-300,-300,1700,2500);floor(1370,'#d8c7a6','#a98f6c');rr(60,190,960,960,20,'#a8683a',14);rr(95,225,890,890,8,'#d9a877',8);sign(540,215,640,120,'NÃO ESQUEÇA!',74,'#fff3d6','#c0392b',-.02);[[260,440,0],[540,430,1],[820,445,2],[260,840,3],[820,830,4]].forEach(([x,y,i])=>{foto(x,y,.62,(R(i)-.5)*.16,1,1,outra(i));el(x,y-125,13,13,'#e4573d',6)});q&&q()};
const vulto=(x,y,s,a)=>layer(a,()=>pa(x,y,s,{aL:.15,aR:.15}),'brightness(0)');
const espelho=(t,al,z)=>{c.fillStyle=G(0,H,'#17142e','#2c2348');c.fillRect(-300,-300,1700,2600);for(let i=0;i<9;i++){c.fillStyle='rgba(255,255,255,.02)';c.fillRect(i*150-40,-300,60,1900)}floor(1480,'#2a1f38','#150f20');
 rr(170,150,740,1230,[370,370,30,30],'#8a5a2c',14);c.save();c.beginPath();c.roundRect(215,195,650,1140,[325,325,16,16]);c.fillStyle=G(195,1335,'#46568c','#2a2f58');c.fill();c.clip();po([[215,560],[520,195],[640,195],[215,740]],'rgba(255,255,255,.07)',0);luz(540,560,560,'140,170,255',.45);
 vulto(675,1420,1.7,al);pe(430,1330,.95,{mouth:al>.5?'O':'flat',eyes:al>.45?'shock':'open',brow:'up',aL:.3,aR:.3});c.restore();c.beginPath();c.roundRect(215,195,650,1140,[325,325,16,16]);S(10)};
const rosto=(t)=>{};
const punho=()=>{rr(470,1640,140,500,60,SO.shirt,10);el(540,1610,96,86,SO.skin,10);for(let i=0;i<4;i++)rr(474,1545+i*34,112,34,17,SO.skin,7)};
const CB=['#ff5d6c','#ffb52e','#36c98f','#4aa8ff','#b06bff','#ff8ad4'];
const hand=(x,y,s,a,d=1)=>[x+s*d*(62+Math.sin(a)*78+Math.sin(a+.35)*62),y+s*(-248+Math.cos(a)*78+Math.cos(a+.35)*62)];
const ico=(k,x,y,s)=>at(x,y,s,0,()=>{
 if(k==0){po([[-34,40],[-62,82],[-30,70]],'#ff5d6c',7);po([[34,40],[62,82],[30,70]],'#ff5d6c',7);c.beginPath();c.moveTo(0,-90);c.quadraticCurveTo(58,-30,34,72);c.lineTo(-34,72);c.quadraticCurveTo(-58,-30,0,-90);c.fillStyle='#fff';c.fill();S(8);el(0,-14,18,18,'#4aa8ff',7);po([[-18,76],[18,76],[0,112]],'#ffb52e',6)}
 if(k==1){at(0,0,1,.5,()=>{rr(-15,0,30,100,12,'#3a3450',7);el(0,-28,44,48,'#d9dce8',8);ln([[-36,-28],[36,-28]],5);ln([[0,-70],[0,14]],5)})}
 if(k==2){ln([[0,0],[-50,95]],12);ln([[0,0],[50,95]],12);el(0,0,74,74,null,9);for(let i=0;i<6;i++){const a=i*Math.PI/3+RT*1.2;ln([[0,0],[Math.cos(a)*74,Math.sin(a)*74]],5);el(Math.cos(a)*74,Math.sin(a)*74,15,15,CB[i],5)}}
 if(k==3){const p=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?34:80;p.push([Math.cos(a)*r,Math.sin(a)*r])}po(p,'#ffe14d',8)}
 if(k==4)heart(0,8,1.3);
 if(k==5){rr(-66,-50,62,100,8,'#fff',7);rr(4,-50,62,100,8,'#fff',7);for(let i=0;i<3;i++){ln([[-52,-25+i*24],[-20,-25+i*24]],5);ln([[18,-25+i*24],[50,-25+i*24]],5)}}});
const mix=(k,g)=>{const n=parseInt(k.slice(1),16),q=[n>>16,n>>8&255,n&255],m=q[0]*.3+q[1]*.59+q[2]*.11;return'rgb('+q.map(v=>Math.round(L(v,m*.7+40,g))).join()+')'};
// balao com barbante preso em (hx,hy)
const balao=(x,y,s,k,hx,hy,o={})=>{const f=mix(k,o.g||0);if(hx!=null){c.beginPath();c.moveTo(x,y+128*s);c.quadraticCurveTo(x+(hx-x)*.1,(y+hy)/2+40*s,hx,hy);S(6,'#f7ecd2')}at(x,y,s,o.r??Math.sin(RT*1.8+x)*.06,()=>{po([[-16,136],[16,136],[0,108]],f,7);el(0,0,100,118,f,9);c.save();c.beginPath();c.ellipse(0,0,96,114,0,0,7);c.clip();el(26,34,104,118,'rgba(0,0,40,.12)',0);el(-8,-8,96,112,f,0);c.restore();el(-40,-52,17,30,'rgba(255,255,255,.75)',0,.5);if(o.i!=null)ico(o.i,0,6,.72);el(0,0,100,118,null)})};
const SO={style:'short',shirt:'#ffc531',dress:1,hair:'#2a1a14',skin:'#a8693f',blush:1};
const so=(x,y,s,o={})=>{at(x,y,s,o.rot||0,()=>{c.translate(0,(o.bob||0)*-10);for(const d of[-1,1]){el(d*92,-468,56,54,SO.hair,9);el(d*70,-446,15,15,'#ff5d6c',6)}});person(x,y,s,{...SO,...o})};
// barbante da Sofia: sobe da mao e termina no nada
const barb=(hx,hy,h,o={})=>{const p=[];for(let i=0;i<=24;i++){const q=i/24;p.push([hx+Math.sin(q*3+RT*1.6)*26*q*(h/500),hy-h*q])}if(o.glow){ln(p,60*o.glow,'rgba(255,240,150,.25)');ln(p,32*o.glow,'rgba(255,245,180,.5)')}ln(p,o.w||12);ln(p,(o.w||12)*.5,o.glow?'#fffbe0':'#f7ecd2');(o.l||[]).forEach((v,i)=>{if(v<=0)return;const q=p[Math.min(24,3+i*3)],r=bk(v)*(o.lr||16)*(1+.15*Math.sin(RT*8+i));luz(q[0],q[1],r*5,'255,235,130',.7);el(q[0],q[1],r,r,CB[i%6],5);el(q[0]-r*.3,q[1]-r*.3,r*.3,r*.3,'#fff',0)});return p[24]};
const K=[{shirt:'#4aa8ff',hair:'#3a2418',skin:'#f2c7a0'},{shirt:'#ff8ab5',hair:'#c4511f',skin:'#f2c7a0',style:'long',dress:1},{shirt:'#36a96f',hair:'#1c1410',skin:'#8d5a3b',glasses:1},{shirt:'#e4573d',hair:'#d99a2e',skin:'#f2c7a0'},{shirt:'#8f6bd6',hair:'#16100c',skin:'#6f4530',style:'long',dress:1}];
const kid=(i,x,y,s,o={})=>person(x,y,s,{...K[i],...o});
const velho=(x,y,s,o={})=>{person(x,y,s,{shirt:'#5a4a78',hair:'#d8d8e0',skin:'#b87a4e',pants:'#3a3048',stache:1,hat:'#3f3358',...o});at(x,y,s,0,()=>{c.save();c.beginPath();c.ellipse(0,-385,100,104,0,0,7);c.clip();c.beginPath();c.arc(0,-388,94,.2,Math.PI-.2);c.lineWidth=40;c.strokeStyle='#e4e4ea';c.lineCap='butt';c.stroke();c.restore();el(0,-385,104,108,null)})};
const raios=(x,y,k,a=.25,v=.2,n=16)=>{for(let i=0;i<n;i+=2){const q=i*2*Math.PI/n+RT*v;po([[x,y],[x+Math.cos(q)*2200,y+Math.sin(q)*2200],[x+Math.cos(q+2*Math.PI/n)*2200,y+Math.sin(q+2*Math.PI/n)*2200]],`rgba(${k},${a})`,0)}};
const praca=(t,n=0)=>{rua(t,0,n?'#4a4f86':'#6fcdf2',n?'#8a86a8':'#fff3cc');if(!n)luz(870,230,430,'255,240,170',.8);else{c.fillStyle='rgba(25,25,70,.42)';c.fillRect(-300,-300,1700,2600)}};
const band=(y,t)=>{c.beginPath();for(let x=-100;x<=1180;x+=20)c.lineTo(x,y+Math.sin((x+100)/1280*Math.PI)*70);S(7);for(let i=0;i<13;i++){const x=-60+i*98,q=y+Math.sin((x+100)/1280*Math.PI)*70;po([[x-34,q],[x+34,q],[x+Math.sin(t*4+i)*6,q+76]],CB[i%6],6)}};
const giga=(x,y,s,t,o={})=>at(x,y,s*(1+.012*Math.sin(t*3)),0,()=>{luz(0,0,760,'255,245,190',.55*(o.a??1));layer(o.a??1,()=>{po([[-26,408],[26,408],[0,360]],'#fff6d8',9);c.beginPath();c.ellipse(0,0,310,366,0,0,7);c.save();c.clip();c.fillStyle='rgba(255,255,255,.28)';c.fillRect(-400,-400,800,800);for(let i=0;i<6;i++){const a=t*.5+i*Math.PI/3;const X=Math.cos(a)*170,Y=Math.sin(a)*200,g=c.createRadialGradient(X,Y,10,X,Y,260);g.addColorStop(0,CB[i]+'aa');g.addColorStop(1,CB[i]+'00');c.fillStyle=g;c.fillRect(-400,-400,800,800)}c.restore();
 (o.ic||[]).forEach((v,i)=>{if(v>0){const a=i*2*Math.PI/5-1.57+Math.sin(t*.8)*.2;ico(i==4?5:i,Math.cos(a)*165,Math.sin(a)*195,bk(v)*.95)}});c.beginPath();c.ellipse(0,0,310,366,0,0,7);S(12,'#fff');el(-150,-190,40,80,'rgba(255,255,255,.85)',0,.6)});});
const PV=(id,d=.25)=>P(RT,ev(id),ev(id)+d);
const noite=(t,cl)=>{sky(cl?'#6fcdf2':'#2c2f62',cl?'#fff3cc':'#6b6791',cl?'#ffe3b0':'#4b4870')};
const foguete=(x,y,s,f)=>at(x,y,s,0,()=>{if(f){const h=150+Math.sin(RT*50)*30;po([[-56,130],[56,130],[0,130+h]],'#ff9a2e',8);po([[-28,130],[28,130],[0,130+h*.55]],'#ffe14d',0)}po([[-90,20],[-160,140],[-88,124]],'#c98a4e',9);po([[90,20],[160,140],[88,124]],'#c98a4e',9);rr(-92,-170,184,300,16,'#dba266',10);po([[-92,-170],[92,-170],[0,-310]],'#ff5d6c',10);el(0,-60,50,50,'#bfeaff',9);T('SONHO 1',0,70,38,'#7a4a24');ln([[-92,24],[92,24]],5,'rgba(90,50,20,.5)')});
const parque=(x,y,s,p)=>at(x,y,s,0,()=>{ln([[0,-230],[-110,0]],24);ln([[0,-230],[110,0]],24);at(0,-230,bk(p),RT*.9*p,()=>{el(0,0,170,170,null,14);for(let i=0;i<8;i++){const a=i*Math.PI/4;ln([[0,0],[Math.cos(a)*170,Math.sin(a)*170]],9);el(Math.cos(a)*170,Math.sin(a)*170,30,30,CB[i%6],8)}el(0,0,26,26,'#ffe14d',8)})});
const nota=(t,x,y,n=6)=>{for(let i=0;i<n;i++){const q=(t*.7+i/n)%1;c.globalAlpha=1-q;at(x+Math.sin(q*5+i)*120+(i-n/2)*50,y-q*420,1,Math.sin(t*3+i)*.3,()=>T(i%2?'♪':'♫',0,0,110,CB[i%6],INK,18));c.globalAlpha=1}};
