const $=i=>document.getElementById(i);PLANOS.forEach((s,i)=>{s.fim=i<PLANOS.length-1?PLANOS[i+1].ini:DUR;if(s.fim<=s.ini)console.error('ordem',i)});
window.DURACAO=DUR;window.EVENTOS=[...PLANOS.slice(1).filter(s=>s.tr!='corte').map(s=>[s.ini-.1,'whoosh']),...SONS];window.SEC=MUSICA;
const pin=(s,T,ex,o=1,bl='')=>{const t=T-s.ini,[cx,cy,z]=s.cam(t,s.fim-s.ini,T);return `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="transform:${ex};opacity:${o};${bl}"><g transform="translate(540 960) scale(${z}) translate(${-cx} ${-cy})">${s.des(t,T,s.fim-s.ini)}</g></svg>`};
window.quadro=T=>{let i=PLANOS.findLastIndex(s=>T>=s.ini);if(i<0)i=0;const s=PLANOS[i],t=T-s.ini,E=.24,a=i&&t<E&&s.tr!='corte'?PLANOS[i-1]:null,e=a?io(t,0,E):1;let h='';
 if(a){const A=a.fim-.001,b=`filter:blur(${S(e*3.14)*9}px)`;if(s.tr=='lado')h=pin(a,A,`translateX(${-e*1080}px)`,1,b)+pin(s,T,`translateX(${(1-e)*1080}px)`,1,b);else if(s.tr=='cima')h=pin(a,A,`translateY(${e*1920}px)`,1,b)+pin(s,T,`translateY(${-(1-e)*1920}px)`,1,b);else h=pin(a,A,`scale(${1+e*.7})`,1)+pin(s,T,`scale(${1.35-.35*e})`,e)}
 else h=pin(s,T,'none');
 let tx=0,ty=0;for(const [q,f] of TREMOR){const x=T-q;if(x>=0&&x<.5){const g=f*(1-x/.5);tx+=S(x*90)*g;ty+=C(x*77)*g}}let fl='';for(const [q,c] of FLASH){const x=T-q;if(x>=0&&x<.45)fl=`<div style="position:absolute;inset:0;background:${c};opacity:${.9*(1-x/.45)}"></div>`}
 $('pal').innerHTML=`<div style="position:absolute;inset:0;transform:translate(${tx}px,${ty}px) scale(${tx||ty?1.03:1})">${h}</div>${fl}`;$('vin').style.opacity=s.preto?0:1;
 const l=LEG.findLast(x=>T>=x.t[0]-.06);if(!l||T>=l.f+.3||s.preto){$('leg').innerHTML='';return}let at=0;l.t.forEach((q,k)=>{if(T>=q-.06)at=k});
 $('leg').innerHTML=l.w.map((w,k)=>`<span style="color:${k==at?l.cor:'#fff'};transform:scale(${k==at?1+.1*(1-p(T,l.t[k]-.06,.2)):1})">${w}</span>`).join('')};
