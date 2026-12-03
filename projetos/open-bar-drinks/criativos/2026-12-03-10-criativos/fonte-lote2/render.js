// uso: node render.js <C04> <de> <ate> <pasta-saida>   (quadros a 30 fps)
const { chromium } = require('playwright');
const path=require('path'), fs=require('fs');
(async()=>{
  const S=__dirname; const c=process.argv[2]; const from=+process.argv[3], to=+process.argv[4]; const out=process.argv[5];
  const clips=process.env.CLIPS||path.join(S,'clips');
  fs.mkdirSync(out,{recursive:true});
  const b=await chromium.launch({args:['--allow-file-access-from-files']});
  const html=fs.readFileSync(path.join(S,c+'.html'),'utf8'); const m=html.match(/W:(\d+),H:(\d+)/);
  const pg=await b.newPage({viewport:{width:+m[1],height:+m[2]}});
  pg.on('console',x=>console.log('console:',x.text())); pg.on('pageerror',e=>console.log('ERR',e.message));
  await pg.goto('file://'+path.join(S,c+'.html')+'?clips='+encodeURIComponent('file://'+clips));
  await pg.evaluate(async()=>{const fams=['700 80px "Playfair Display"','italic 700 80px "Playfair Display"','900 80px "Playfair Display"','italic 900 80px "Playfair Display"','400 40px "Inter Tight"','500 40px "Inter Tight"','600 40px "Inter Tight"','700 40px "Inter Tight"'];for(const f of fams) await document.fonts.load(f,'ÁãçõWH');await document.fonts.ready;});
  for(let f=from;f<to;f++){ await pg.evaluate(f=>window.renderFrame(f),f); await pg.screenshot({path:path.join(out,String(f).padStart(4,'0')+'.jpg'),type:'jpeg',quality:93}); }
  await b.close();
})();
