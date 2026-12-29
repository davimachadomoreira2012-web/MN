let CAP=[],TL=null,RT=0;const HL={N:'#ffe14d',C:'#a6f58a',S:'#8fe0ff'};
function frame(t){RT=t;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,H);let k=TL.cuts.length-1;while(k&&t<TL.cuts[k]-1e-4)k--;const a=TL.cuts[k],b=TL.cuts[k+1]??TL.D;
 let kx=0,ky=0;for(const e of TL.ev)if(/explode|foguete/.test(e.snd)&&t>=e.t&&t<e.t+.35){const q=(1-(t-e.t)/.35)*14*e.g;kx+=Math.sin(t*95)*q;ky+=Math.cos(t*83)*q}
 c.save();c.translate(540+kx,960+ky);c.scale(1.02,1.02);c.translate(-540,-960);SC[k](t,a,b);c.restore();if(k==SC.length-1)return;
 for(const e of TL.ev){const d=t-e.t;if(e.txt&&d>=0&&d<.75){c.globalAlpha=1-P(d,.5,.75);at(e.x,e.y-d*30,bk(P(d,-.034,.12)),-.12,()=>T(e.txt,0,0,e.z,e.c,INK,e.z*.2));c.globalAlpha=1}}
 if(k&&t<a+.1){const q=1-(t-a)/.1,d=k%2?1:-1;for(let i=1;i<=6;i++){c.globalAlpha=.35*q;c.drawImage(c.canvas,d*i*22*q,0)}c.globalAlpha=1}
 const g=c.createRadialGradient(540,900,650,540,900,1250);g.addColorStop(0,'rgba(10,0,40,0)');g.addColorStop(1,'rgba(10,0,40,.5)');c.fillStyle=g;c.fillRect(0,0,W,H);
 const C=CAP.find(k=>t>=k.a&&t<k.b);if(C)at(540,1400,L(.8,1,bk(P(t,C.a,C.a+.12))),0,()=>{let fs=92;c.font=`900 ${fs}px Inter`;const full=C.w.map(q=>q[0]).join(' ');let tw=c.measureText(full).width;if(tw>860){fs*=860/tw;c.font=`900 ${fs}px Inter`;tw=c.measureText(full).width}let x=-tw/2;const sp=c.measureText(' ').width;C.w.forEach((q,i)=>{const ww=c.measureText(q[0]).width,on=t>=q[1]&&(i==C.w.length-1||t<C.w[i+1][1]);T(q[0],x,0,fs,on?HL[q[3]]:'#fff',INK,24,'left');x+=ww+sp})})}
