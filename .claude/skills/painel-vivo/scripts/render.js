// uso: node render.js <pasta com index.html> <saida.mp4> [narracao.mp3]
const {chromium}=require('playwright'),{spawnSync}=require('child_process'),fs=require('fs'),os=require('os'),path=require('path');
const FPS=30,ABAS=4,[,,pasta,saida,voz]=process.argv;
if(!pasta||!saida){console.error('uso: node render.js <pasta> <saida.mp4> [narracao]');process.exit(1)}
const roda=(c,a)=>{const r=spawnSync(c,a,{stdio:['ignore','inherit','inherit']});if(r.status!==0)throw Error(c+' falhou')};
(async()=>{
  const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'painel-')),b=await chromium.launch();
  try{
    const abre=async()=>{const g=await b.newPage({viewport:{width:1080,height:1920}});g.on('pageerror',e=>{throw e});
      await g.goto('file://'+path.resolve(pasta,'index.html'));await g.evaluate(()=>document.fonts.ready);return g};
    const abas=await Promise.all(Array.from({length:ABAS},abre));
    const {dur,ev}=await abas[0].evaluate(()=>({dur:DURACAO,ev:EVENTOS})),n=Math.round(dur*FPS);
    await Promise.all(abas.map(async(g,k)=>{for(let i=k;i<n;i+=ABAS){await g.evaluate(t=>quadro(t),i/FPS);
      await g.screenshot({path:path.join(tmp,String(i).padStart(5,'0')+'.jpg'),type:'jpeg',quality:95})}}));
    fs.writeFileSync(path.join(tmp,'ev.json'),JSON.stringify({dur,ev}));
    roda('python3',[path.join(__dirname,'som.py'),path.join(tmp,'ev.json'),path.join(tmp,'som.wav')]);
    const audio=voz?['-i',voz,'-filter_complex','[1:a]volume=0.35[m];[2:a]apad[v];[m][v]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.95[a]','-map','0:v','-map','[a]']:[];
    roda('ffmpeg',['-y','-loglevel','error','-framerate',''+FPS,'-i',path.join(tmp,'%05d.jpg'),'-i',path.join(tmp,'som.wav'),...audio,
      '-c:v','libx264','-crf','18','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart','-t',''+dur,saida]);
    console.log(`${saida}: ${dur.toFixed(1)}s, ${n} quadros`);
  }finally{await b.close();fs.rmSync(tmp,{recursive:true,force:true})}
})().catch(e=>{console.error(e);process.exit(1)});
