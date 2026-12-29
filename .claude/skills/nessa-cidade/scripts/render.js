// uso: node render.js <pasta do vídeo> eventos | folha | quadros
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),os=require('os');
const [,,pasta,modo]=process.argv,V=path.resolve(pasta),M=path.join(__dirname,'../motor');
(async()=>{const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'nc-'));for(const f of fs.readdirSync(M))fs.copyFileSync(path.join(M,f),path.join(tmp,f));for(const f of['cenas.js','dados.js'])fs.copyFileSync(path.join(V,f),path.join(tmp,f));
 const b=await chromium.launch(),abre=async()=>{const g=await b.newPage({viewport:{width:1080,height:1920}});g.on('pageerror',e=>{console.error('ERRO',e.message);process.exit(1)});g.on('console',m=>console.log(m.text()));await g.goto('file://'+tmp+'/index.html');await g.evaluate(async()=>{await document.fonts.load('800 70px Pop');await document.fonts.ready});return g};
 const foto=(g,t,p)=>g.evaluate(t=>quadro(t),t).then(()=>g.screenshot({path:p,type:'jpeg',quality:92}));
 try{const g=await abre(),d=await g.evaluate(()=>({dur:DURACAO,ev:EVENTOS,sec:SEC,pl:PLANOS.map(s=>[s.ini,s.fim]),pal:T_.flat().map(x=>x[0])}));
  fs.writeFileSync(path.join(V,'eventos.json'),JSON.stringify({dur:d.dur,ev:d.ev,sec:d.sec}));const O=path.join(V,'quadros');
  const perto=d.pl.slice(1).filter(([a])=>d.pal.some(p=>Math.abs(p-a)<.15)).length;console.log('duração',d.dur,'planos',d.pl.length,'cortes em cima de uma palavra',Math.round(100*perto/(d.pl.length-1))+'%','durações',d.pl.map(x=>(x[1]-x[0]).toFixed(1)).join(' '));
  if(modo!='eventos'){fs.rmSync(O,{recursive:true,force:true});fs.mkdirSync(O)}
  if(modo=='folha'){let n=0;for(const[a,z]of d.pl)for(const k of[.45,.92])await foto(g,a+(z-a)*k,path.join(O,String(n++).padStart(2,0)+'.jpg'))}
  if(modo=='quadros'){const n=Math.floor(d.dur*30),ab=[g,...await Promise.all([1,2,3].map(abre))];await Promise.all(ab.map(async(g,k)=>{for(let i=k;i<n;i+=4)await foto(g,i/30,path.join(O,String(i).padStart(5,0)+'.jpg'))}));console.log('quadros',n)}
 }finally{await b.close();fs.rmSync(tmp,{recursive:true,force:true})}})();
