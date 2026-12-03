// uso: node render.js <C01|C02|C03|C09|C10> <de> <até> <pasta de saída>
// Lê comp.html da pasta SITE (padrão: $WORK/site, onde fazer-tudo.sh copia comp.html, fonts, assets e liga clips/)
const { chromium } = require('playwright');
const path=require('path'), fs=require('fs');
(async()=>{
  const SITE=process.env.SITE||path.join(process.env.WORK,'site');
  const v=process.argv[2]; const from=+process.argv[3], to=+process.argv[4]; const out=process.argv[5];
  fs.mkdirSync(out,{recursive:true});
  const b=await chromium.launch({args:['--allow-file-access-from-files']}); const pg=await b.newPage({viewport:{width:1080,height:1920}});
  pg.on('pageerror',e=>console.log('ERR',e.message));
  await pg.goto('file://'+SITE+'/comp.html?v='+v);
  await pg.evaluate(async()=>{const fams=['700 80px "Playfair Display"','italic 700 80px "Playfair Display"','900 80px "Playfair Display"','italic 900 80px "Playfair Display"','400 40px "Inter Tight"','500 40px "Inter Tight"','600 40px "Inter Tight"','700 40px "Inter Tight"'];for(const f of fams) await document.fonts.load(f,'ÁãçõWH“”…');await document.fonts.ready;});
  for(let f=from;f<to;f++){ await pg.evaluate(f=>window.renderFrame(f),f); await pg.screenshot({path:path.join(out,String(f).padStart(4,'0')+'.jpg'),type:'jpeg',quality:93}); }
  await b.close();
})();
