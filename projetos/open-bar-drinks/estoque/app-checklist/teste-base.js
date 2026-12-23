// Base dos testes: tela de iPhone e um banco falso compartilhado entre dois "celulares".
const {chromium}=require('playwright'),{execFileSync}=require('child_process'),path=require('path'),fs=require('fs');
const CAP=process.argv[2]||require('os').tmpdir(),html=fs.readFileSync(process.env.APP||path.join(__dirname,'index.html'),'utf8'),XLS=path.join(__dirname,'..','modelo-checklist-original.xlsx');
const placar={falhas:0};const ok=(n,c,x='')=>{console.log((c?'PASSOU ':'FALHOU ')+n+(x!==''?' | '+x:''));if(!c)placar.falhas++};
const espera=ms=>new Promise(r=>setTimeout(r,ms));
const loja=new Map(),paginas=new Set();const conta={n:0};
const avisa=()=>Promise.all([...paginas].map(p=>p.evaluate(s=>window.__chega&&window.__chega(s),[...loja]).catch(()=>{})));
const banco=async(op,p,d)=>{await espera(15);if(op==='get')return loja.get(p)||null;conta.n++;
  if(op==='set')loja.set(p,d);if(op==='update'){if(!loja.has(p))return 'falta';loja.set(p,{...loja.get(p),...d})}avisa();return 'ok'};
const injeta=()=>{ // window.claude.use('db') falso, com o mesmo contrato usado pela página
  let todos=null;const ouv=new Set(),off=()=>{if(!navigator.onLine)return new Promise((_,r)=>setTimeout(()=>r({code:'unavailable'}),200))};
  const snap=(id,b)=>({id,exists:!!b,data:()=>b&&Object.freeze({...b}),metadata:{fromCache:false}});
  const manda=o=>{if(!todos||!navigator.onLine)return;const ds=todos.filter(([p])=>p.startsWith(o.c+'/')&&!p.slice(o.c.length+1).includes('/')).map(([p,b])=>snap(p.slice(o.c.length+1),b));o.f({docs:ds,metadata:{fromCache:false}})};
  window.__chega=s=>{todos=s;ouv.forEach(manda)};
  const db={doc:p=>({get:async()=>{await off();const b=await __banco('get',p);return snap(p.split('/').pop(),b)},
      set:async d=>{await off();await __banco('set',p,d)},update:async d=>{await off();if(await __banco('update',p,d)==='falta')throw{code:'invalid_argument'}}}),
    collection:c=>({onSnapshot:f=>{const o={c,f};ouv.add(o);__tudo().then(s=>{todos=s;manda(o)});return()=>ouv.delete(o)}})};
  addEventListener('online',()=>__tudo().then(s=>{todos=s;ouv.forEach(manda)}));
  window.claude={use:async n=>n==='db'&&!window.__semdb?db:null};
};
async function celular(br,o={},guardado){
  const c=await br.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true,locale:'pt-BR',...o});
  await c.exposeFunction('__banco',banco);await c.exposeFunction('__tudo',()=>[...loja]);await c.addInitScript(injeta);if(guardado)await c.addInitScript(d=>{if(!localStorage.length)for(const k in d)localStorage[k]=d[k]},guardado);
  await c.route('**/*',r=>r.request().url()==='https://app.teste/'?r.fulfill({contentType:'text/html',body:html}):/googleapis|gstatic/.test(r.request().url())?r.abort():r.abort());
  const p=await c.newPage();p.setDefaultTimeout(5000);p.erros=[];p.on('pageerror',e=>p.erros.push(e.message));paginas.add(p);await p.goto('https://app.teste/');await espera(250);return p}
const T=(p,s)=>p.locator(s).first().tap();
const a=(n,id)=>`[data-a="${n}"]`+(id?`[data-id="${id}"]`:'');
const val=(p,id)=>p.inputValue('#n-'+id).catch(()=>null);
const lado=p=>p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
const pequenos=p=>p.evaluate(()=>[...document.querySelectorAll('button,input,select,textarea,summary')].filter(e=>e.offsetParent).filter(e=>{const r=e.getBoundingClientRect();return r.height<44||r.width<44||(/INPUT|SELECT|TEXTAREA/.test(e.tagName)&&parseFloat(getComputedStyle(e).fontSize)<16)}).map(e=>e.outerHTML.slice(0,90)));
module.exports={chromium,execFileSync,path,fs,CAP,html,XLS,placar,ok,espera,loja,conta,celular,T,a,val,lado,pequenos};
