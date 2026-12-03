const { chromium } = require('playwright');
const path=require('path'), fs=require('fs');
(async()=>{
  const S=__dirname; const v=process.argv[2]||'A'; const from=+(process.argv[3]||0), to=+(process.argv[4]||450); const out=process.argv[5]||path.join(S,'out',v);
  fs.mkdirSync(out,{recursive:true});
  const b=await chromium.launch({args:['--allow-file-access-from-files']}); const pg=await b.newPage({viewport:{width:1080,height:1920}});
  pg.on('console',m=>console.log('console:',m.text())); pg.on('pageerror',e=>console.log('ERR',e.message));
  await pg.goto('file://'+S+'/comp.html?v='+v.replace(/^(\w)-sem-logo$/,'$1&nologo=1'));
  await pg.evaluate(async()=>{const fams=['700 80px "Playfair Display"','italic 700 80px "Playfair Display"','900 80px "Playfair Display"','italic 900 80px "Playfair Display"','italic 400 80px "Playfair Display"','400 40px "Inter Tight"','500 40px "Inter Tight"','600 40px "Inter Tight"','700 40px "Inter Tight"'];for(const f of fams) await document.fonts.load(f,'ÁãçõWH');await document.fonts.ready;});
  const fl=await pg.evaluate(()=>[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family+' '+f.style+' '+f.weight));
  console.log('fonts loaded:',[...new Set(fl)].join(' | '));
  for(let f=from;f<to;f++){ await pg.evaluate(f=>window.renderFrame(f),f); await pg.screenshot({path:path.join(out,String(f).padStart(4,'0')+'.jpg'),type:'jpeg',quality:93}); }
  await b.close();
})();
