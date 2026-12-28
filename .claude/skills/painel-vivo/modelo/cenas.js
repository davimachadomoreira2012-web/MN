// O único arquivo que muda de um vídeo para outro.
// legenda: [segundo dentro da cena, texto]; * antes da palavra = destaque na cor.
// sons: [segundo dentro da cena, 'clique' | 'pop' | 'ok'].
const VIDEO={marca:'PAINEL VIVO',cor:'#3d8bff',cenas:[
{etapa:'01 · PEDIDO',dur:3,legenda:[[0,'você *pede'],[1.3,'um *vídeo']],sons:[[1.3,'pop'],[2.1,'pop']],desenha:t=>`
 <div class="card" style="left:170px;top:110px;width:560px;height:760px;border-radius:60px">
  <div style="padding:44px 40px 26px;font-size:34px;font-weight:700;border-bottom:2px solid var(--linha)">Conversa</div>
  <div style="position:absolute;right:34px;top:200px;background:var(--cor);padding:26px 32px;border-radius:32px 32px 8px 32px;font-size:38px;font-weight:600;transform-origin:100% 100%;transform:scale(${mola(t,1.3)})">faz um vídeo<br>pra mim?</div>
  <div style="position:absolute;left:34px;top:390px;background:#252936;padding:26px 36px;border-radius:32px 32px 32px 8px;font-size:38px;transform-origin:0 100%;transform:scale(${mola(t,2.1)})">Bora! 🎬</div>
  <div style="position:absolute;left:30px;right:30px;bottom:34px;height:86px;border-radius:43px;background:#0d0f14;border:2px solid var(--linha);padding:22px 32px;font-size:32px;color:${t<1.3?'var(--txt)':'var(--fraco)'}">${t<1.3?digita('faz um vídeo pra mim?',t,-.35,14)+'<b style="color:var(--cor)">|</b>':'Mensagem'}</div>
 </div>`},
{etapa:'02 · ROTEIRO',dur:3.4,legenda:[[0,'eu escrevo'],[1.4,'o *roteiro']],sons:[[.3,'clique'],[.9,'clique'],[1.5,'clique'],[2.1,'clique']],desenha:t=>`
 <div class="card" style="left:80px;top:110px;width:740px;height:760px">${barra('roteiro.md')}
 ${[['GANCHO','prende nos 3 primeiros segundos'],['PROBLEMA','mostra a dor de quem assiste'],['VIRADA','apresenta a solução'],['CHAMADA','diz o que fazer agora']].map(([a,b],k)=>{const q=.3+k*.6,o=p(t,q,.3);return `
  <div style="margin:${k?0:34}px 34px 22px;height:136px;padding:24px 28px;border-radius:18px;border:2px solid ${t>=q&&t<q+.6?'var(--cor)':'var(--linha)'};opacity:${.25+.75*o}">
  <div class="mono" style="font-size:24px;color:var(--cor);font-weight:700">${a}</div><div style="font-size:33px;margin-top:10px">${digita(b,t,q,55)}</div></div>`}).join('')}
 </div>`},
{etapa:'03 · MONTAGEM',dur:3.6,legenda:[[0,'animo tudo'],[1.5,'em *código']],sons:[[.3,'pop'],[.5,'pop'],[.7,'pop'],[.9,'pop'],[1.5,'clique']],desenha:t=>`
 <div class="card" style="left:60px;top:110px;width:780px;height:760px">${barra('montagem')}
  <div style="display:flex;gap:16px;padding:34px 30px 20px">${['💬','📝','🎞️','✅'].map((e,k)=>`<div style="flex:1;height:230px;border-radius:16px;background:linear-gradient(160deg,#263452,#141821);display:grid;place-items:center;font-size:66px;transform:scale(${mola(t,.3+k*.2)})">${e}</div>`).join('')}</div>
  <div class="mono" style="margin:6px 30px;padding:24px;border-radius:16px;background:#0b0d12;font-size:29px;line-height:1.6;height:150px;color:#b9c4dc">${digita('cena(t) => entra(cartao, t)',t,.8,24)}<br><span style="color:var(--ok)">${digita('✓ quadro '+Math.floor(lim((t-1.8)/1.5)*375)+' de 375',t,1.8,60)}</span></div>
  <div style="display:flex;align-items:center;gap:7px;height:150px;margin:20px 30px 0">${Array.from({length:52},(_,k)=>`<i style="flex:1;border-radius:4px;height:${18+Math.abs(Math.sin(k*1.7)*Math.cos(k*.43))*112*p(t,.6+k*.012,.4)}px;background:${k/52<lim((t-.8)/2.6)?'var(--cor)':'#343947'}"></i>`).join('')}</div>
 </div>`},
{etapa:'04 · PRONTO',dur:2.5,legenda:[[0,'e te entrego'],[1,'*pronto']],sons:[[.7,'ok']],desenha:t=>`
 <div class="card" style="left:235px;top:90px;width:430px;height:764px;border-color:var(--cor);background:linear-gradient(165deg,var(--cor),#0f1830 65%);transform:scale(${.85+.15*mola(t,.05)})">
  <div style="position:absolute;top:230px;left:135px;width:160px;height:160px;border-radius:50%;background:#fff;display:grid;place-items:center;transform:scale(${mola(t,.25)})"><div style="margin-left:14px;border-left:58px solid var(--cor);border-top:36px solid transparent;border-bottom:36px solid transparent"></div></div>
  <div style="position:absolute;bottom:130px;width:100%;text-align:center;font-size:50px;font-weight:800">Seu vídeo</div>
  <div class="mono" style="position:absolute;bottom:64px;left:115px;width:200px;text-align:center;padding:10px;border-radius:30px;background:var(--ok);color:#04250f;font-weight:700;font-size:28px;transform:scale(${mola(t,.7)})">✓ pronto</div>
 </div>`}
]};
