// Motor de composicao do lote 2 (C04-C08). Cada Cxx.html define CONF e o DOM dos textos.
// Camadas: canvas (bruto em camera lenta + imagens de IA com motion 2.5D) + DOM (textos) + ffmpeg (grao).
const QS=new URLSearchParams(location.search);
const CLIPDIR=QS.get('clips')||'clips';
const IA='../ia/prontas/';
const FPS=30, BG='#1E1A1F';
let W=1080,H=1920,cv,ctx;
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const lerp=(a,b,t)=>a+(b-a)*t;
const eOutExpo=t=>t>=1?1:1-Math.pow(2,-10*t);
const eOutCubic=t=>1-Math.pow(1-t,3);
const eInOut=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const eOutBack=t=>{const c1=1.5,c3=c1+1;return 1+c3*Math.pow(t-1,3)+c1*Math.pow(t-1,2)};
const prog=(t,s,d,e=eOutExpo)=>e(clamp((t-s)/d));
function pw(keys,t){if(t<=keys[0][0])return keys[0][1];for(let i=1;i<keys.length;i++){if(t<=keys[i][0]){const [a,b]=keys[i-1],[c,d]=keys[i];return lerp(b,d,(t-a)/(c-a))}}return keys[keys.length-1][1]}
function rnd(i){const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)}
const $=id=>document.getElementById(id);

// ---------- imagens ----------
const CLIPN={foam:108,pour:132,team:136,teamW:136,lanternS:150,flair:312,brinde:192,pourW:132,barW:156,flairW:144};
const icache=new Map(), fcache=new Map();
function loadImg(src){if(icache.has(src))return icache.get(src);const im=new Image();const p=new Promise(r=>{im.onload=()=>r(im);im.onerror=()=>{console.log('ERRIMG '+src);r(null)}});im.src=src;icache.set(src,p);return p}
function clipFrame(clip,i){i=clamp(Math.round(i),1,CLIPN[clip]);const k=clip+i;if(fcache.has(k))return fcache.get(k);
  const im=new Image();const p=new Promise(r=>{im.onload=()=>r(im);im.onerror=()=>{console.log('ERRCLIP '+k);r(null)}});
  im.src=`${CLIPDIR}/${clip}/${String(i).padStart(4,'0')}.jpg`;fcache.set(k,p);if(fcache.size>90)fcache.delete(fcache.keys().next().value);return p}
const pool={};
function tmp(name,w,h){const k=name+'_'+w+'x'+h;let c=pool[k];if(!c){c=document.createElement('canvas');c.width=w;c.height=h;pool[k]=c}return c}

// cover com folga para paralaxe: dx/dy nunca revelam borda
function cover(im,w,h,zoom,cx,cy,dx=0,dy=0){const iw=im.width,ih=im.height;const s=Math.max(w/iw,h/ih)*zoom;const dw=iw*s,dh=ih*s;
  let ox=w/2-cx*dw,oy=h/2-cy*dh;ox=Math.min(0,Math.max(w-dw,ox));oy=Math.min(0,Math.max(h-dh,oy));
  dx=clamp(dx,w-dw-ox,-ox);dy=clamp(dy,h-dh-oy,-oy);return {ox:ox+dx,oy:oy+dy,dw,dh}}
const P=(m,u,v)=>[m.ox+u*m.dw,m.oy+v*m.dh];

// ---------- efeitos gerados em codigo ----------
const FX={
  smoke(c,f,t,m){const [X,Y]=P(m,f.u,f.v);const s=m.dw/1000*(f.s||1);const N=f.n||24;c.save();c.globalCompositeOperation='screen';
    for(let i=0;i<N;i++){const a=((t*(f.sp||0.2))+i/N)%1;const x=X+Math.sin(a*4.2+i*1.7)*22*s*a+a*(f.drift||-30)*s;const y=Y-a*(f.h||300)*s;
      const r=(8+a*(f.r||60))*s;const al=(f.o||0.10)*Math.sin(Math.PI*a)*(0.55+0.45*rnd(i));
      const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(236,230,224,${al})`);g.addColorStop(1,'rgba(236,230,224,0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
    c.restore()},
  mist(c,f,t,m){const [X1,Y]=P(m,f.u0,f.v);const [X2]=P(m,f.u1,f.v);const s=m.dw/1000;const N=f.n||30;c.save();c.globalCompositeOperation='screen';
    const t0=f.t0||0;const k=f.burst?clamp((t-t0)/0.5):1;
    for(let i=0;i<N;i++){const a=((t*(f.sp||0.16))+i/N)%1;const x=lerp(X1,X2,rnd(i+9))+Math.sin(a*3+i)*30*s;const y=Y-a*(f.h||260)*s;const r=(20+a*90)*s;
      const al=(f.o||0.08)*Math.sin(Math.PI*a)*k*(0.5+0.5*rnd(i+3));const g=c.createRadialGradient(x,y,0,x,y,r);
      g.addColorStop(0,`rgba(225,235,245,${al})`);g.addColorStop(1,'rgba(225,235,245,0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
    c.restore()},
  bokeh(c,f,t,m,w,h){c.save();c.globalCompositeOperation='screen';const n=f.n||14;const A=f.area||[0,1,0,.5];
    for(let i=0;i<n;i++){const x=lerp(A[0],A[1],rnd(i*3+1))*w+Math.sin(t*0.4+i)*10;const y=lerp(A[2],A[3],rnd(i*3+2))*h-t*(4+6*rnd(i));
      const r=(f.r||[18,58])[0]+rnd(i*7)*((f.r||[18,58])[1]-(f.r||[18,58])[0]);const al=(f.o||0.16)*(0.45+0.55*Math.sin(t*(0.9+rnd(i)*1.3)+i*2.1)**2);
      const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(255,200,120,${al*0.55})`);g.addColorStop(0.8,`rgba(255,190,100,${al})`);g.addColorStop(1,'rgba(255,190,100,0)');c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
    c.restore()},
  glints(c,f,t,m){c.save();c.globalCompositeOperation='screen';const s=m.dw/1000*(f.s||1);
    for(const [u,v,ph,per] of f.pts){const [x,y]=P(m,u,v);const q=((t+ph)%(per||1.6))/(per||1.6);const k=Math.pow(Math.max(0,Math.sin(q*Math.PI)),3);if(k<0.01)continue;
      const L=34*s*k;c.strokeStyle=`rgba(255,246,225,${0.9*k})`;c.lineWidth=2.2*s;c.beginPath();c.moveTo(x-L,y);c.lineTo(x+L,y);c.moveTo(x,y-L);c.lineTo(x,y+L);c.stroke();
      const g=c.createRadialGradient(x,y,0,x,y,14*s*k+1);g.addColorStop(0,`rgba(255,250,235,${k})`);g.addColorStop(1,'rgba(255,230,180,0)');c.fillStyle=g;c.fillRect(x-20*s,y-20*s,40*s,40*s)}
    c.restore()},
  sheen(c,f,t,m){const per=f.per||2.4;const q=((t-(f.t||0))%per+per)%per/(f.d||0.9);if(t<(f.t||0)||q>1)return;
    const [x,y]=P(m,f.u,f.v);const rx=f.rx*m.dw,ry=f.ry*m.dh;c.save();c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.clip();c.globalCompositeOperation='screen';
    const bx=x-rx*1.6+q*rx*3.2;const g=c.createLinearGradient(bx-rx*0.35,y-ry,bx+rx*0.35,y+ry);g.addColorStop(0,'rgba(255,240,210,0)');g.addColorStop(0.5,`rgba(255,244,220,${f.o||0.38})`);g.addColorStop(1,'rgba(255,240,210,0)');
    c.fillStyle=g;c.fillRect(x-rx,y-ry,2*rx,2*ry);c.restore()},
  drops(c,f,t,m){c.save();c.globalCompositeOperation='screen';const s=m.dw/1000;const n=f.n||26;
    for(let i=0;i<n;i++){const per=1.4+rnd(i)*1.2;const a=((t+rnd(i+5)*per)%per)/per;const [x0,y0]=P(m,lerp(f.u0,f.u1,rnd(i+11)),lerp(f.v0,f.v1,rnd(i+13)));
      const vx=(rnd(i+17)-0.5)*120*s;const x=x0+vx*a;const y=y0+a*a*(f.fall||260)*s;const r=(2+rnd(i+19)*4)*s;const al=Math.sin(Math.PI*a)*0.85;
      c.fillStyle=`rgba(255,240,215,${al})`;c.beginPath();c.ellipse(x,y,r*0.8,r*1.5,0,0,7);c.fill();
      const g=c.createRadialGradient(x,y,0,x,y,r*4);g.addColorStop(0,`rgba(255,215,150,${al*0.35})`);g.addColorStop(1,'rgba(255,215,150,0)');c.fillStyle=g;c.fillRect(x-r*4,y-r*4,r*8,r*8)}
    c.restore()},
  splash(c,f,t,m){const tt=t-(f.t||0);if(tt<0||tt>1.1)return;c.save();c.globalCompositeOperation='screen';const s=m.dw/1000;const [X,Y]=P(m,f.u,f.v);
    for(let i=0;i<(f.n||34);i++){const ang=-Math.PI/2+(rnd(i)-0.5)*2.4;const sp=(260+rnd(i+3)*520)*s;const x=X+Math.cos(ang)*sp*tt*(f.wx||1);const y=Y+Math.sin(ang)*sp*tt+0.5*1500*s*tt*tt;
      const r=(1.6+rnd(i+7)*4.2)*s;const al=clamp(1-tt/1.0)*0.95;c.fillStyle=`rgba(255,246,232,${al})`;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
    c.restore()},
  streaks(c,f,t,m){c.save();const s=m.dw/1000;for(let i=0;i<(f.n||9);i++){const per=2.6+rnd(i)*2;const a=((t+rnd(i+2)*per)%per)/per;
      const [x,y0]=P(m,lerp(f.u0,f.u1,rnd(i+31)),lerp(f.v0,f.v1,rnd(i+37)*0.5));const y=y0+eInOut(a)*(f.len||0.18)*m.dh;const r=(3+rnd(i+41)*3)*s;const al=Math.sin(Math.PI*a);
      c.globalCompositeOperation='screen';const g=c.createLinearGradient(x,y-r*14,x,y);g.addColorStop(0,'rgba(255,235,220,0)');g.addColorStop(1,`rgba(255,235,220,${0.28*al})`);c.fillStyle=g;c.fillRect(x-r*0.5,y-r*14,r,r*14);
      c.fillStyle=`rgba(255,250,240,${0.75*al})`;c.beginPath();c.ellipse(x,y,r*0.7,r,0,0,7);c.fill()}
    c.restore()},
};

// ---------- cenas ----------
function lampLevel(t,on){ // luz acendendo: apagada -> 2 piscadas curtas -> acesa
  if(t<on)return 0.0; const k=t-on; if(k<0.07)return 0.9; if(k<0.14)return 0.15; if(k<0.2)return 1.0; if(k<0.25)return 0.45; return 0.55+0.45*eOutCubic(clamp((k-0.25)/0.35));}
async function drawScene(sc,t,c,w,h){
  const tau=t-sc.t0, d=sc.t1-sc.t0, p=clamp(tau/d), e=eInOut(p);
  c.save();c.beginPath();c.rect(0,0,w,h);c.clip();
  if(sc.shake){const k=tau-sc.shake;if(k>=0&&k<0.1){const a=(1-k/0.1)*10;c.translate(Math.sin(k*170)*a,Math.cos(k*130)*a*0.7)}}
  if(sc.type==='clip'){
    const im=await clipFrame(sc.clip,pw(sc.keys,tau)*120+1); if(!im){c.restore();return}
    let z=lerp(sc.z[0],sc.z[1],e); if(sc.zi) z*=1+sc.zi*(1-eOutExpo(clamp(tau/0.35)));
    const cx=lerp(sc.c[0][0],sc.c[1][0],e), cy=lerp(sc.c[0][1],sc.c[1][1],e);
    const m=cover(im,w,h,z,cx,cy);
    if(sc.lamp){const L={...sc.lamp};const lv=lampLevel(tau,L.on);if(L.uk)L.u=pw(L.uk,pw(sc.keys,tau));
      c.filter=`blur(${L.blur||16}px) brightness(${lerp(0.40,0.62,lv)}) saturate(.8)`;c.drawImage(im,m.ox,m.oy,m.dw,m.dh);c.filter='none';
      const o=tmp('LAMP',w,h),oc=o.getContext('2d');oc.clearRect(0,0,w,h);oc.globalCompositeOperation='source-over';
      oc.filter=`brightness(${lerp(0.5,1.08,lv)})`;oc.drawImage(im,m.ox,m.oy,m.dw,m.dh);oc.filter='none';
      const [x,y]=P(m,L.u,L.v);const rx=L.rx*m.dw,ry=L.ry*m.dh;oc.globalCompositeOperation='destination-in';oc.save();oc.translate(x,y);oc.scale(1,ry/rx);
      const g=oc.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(0.55,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');oc.fillStyle=g;oc.fillRect(-rx,-rx,2*rx,2*rx);oc.restore();
      oc.globalCompositeOperation='source-over';c.drawImage(o,0,0);
      c.save();c.globalCompositeOperation='screen';const R=rx*2.6;const gg=c.createRadialGradient(x,y,0,x,y,R);gg.addColorStop(0,`rgba(255,205,130,${0.42*lv})`);gg.addColorStop(0.4,`rgba(240,170,80,${0.16*lv})`);gg.addColorStop(1,'rgba(240,160,70,0)');c.fillStyle=gg;c.fillRect(0,0,w,h);c.restore();
      if(L.sheen&&tau>L.on+0.5) FX.sheen(c,{u:L.u,v:L.v,rx:L.rx*0.9,ry:L.ry*0.9,t:L.on+0.55,d:0.9,per:9,o:0.3},tau,m);
    } else {
      let F=sc.filt||'none'; if(sc.lights){const g0=lampLevel(tau,sc.lights.on);F=(F==='none'?'':F+' ')+`brightness(${lerp(0.42,1,g0)})`;}
      c.filter=F;c.drawImage(im,m.ox,m.oy,m.dw,m.dh);c.filter='none';
      if(sc.clip==='pour'){const src=pw(sc.keys,tau);const S={u:0.61+0.15*src,v:0.80,rw:0.07,rh:0.085};
        const o=tmp('SPOT',w,h),oc=o.getContext('2d');oc.globalCompositeOperation='source-over';oc.clearRect(0,0,w,h);oc.filter='blur(22px)';oc.drawImage(im,m.ox,m.oy,m.dw,m.dh);oc.filter='none';
        const ex=m.ox+S.u*m.dw,ey=m.oy+S.v*m.dh,rx=S.rw*m.dw*1.3,ry=S.rh*m.dh*1.3;oc.globalCompositeOperation='destination-in';oc.save();oc.translate(ex,ey);oc.scale(1,ry/rx);
        const g=oc.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(.6,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');oc.fillStyle=g;oc.fillRect(-rx,-rx,2*rx,2*rx);oc.restore();oc.globalCompositeOperation='source-over';c.drawImage(o,0,0)}
    }
    if(sc.blurs){ // desfoque localizado (rotulos): retangulos em coordenadas da imagem, borda suave
      const o=tmp('BL',w,h),oc=o.getContext('2d'),mk=tmp('BLM',w,h),mc=mk.getContext('2d');
      oc.globalCompositeOperation='source-over';oc.clearRect(0,0,w,h);oc.filter=`blur(${sc.blurPx||22}px)`;oc.drawImage(im,m.ox,m.oy,m.dw,m.dh);oc.filter='none';
      mc.clearRect(0,0,w,h);mc.filter=`blur(${sc.blurFeather||26}px)`;mc.fillStyle='#000';
      for(const r of sc.blurs){const src=pw(sc.keys,tau);const R=Array.isArray(r[0])?pw(r,src):r;const [x0,y0]=P(m,R[0],R[1]),[x1,y1]=P(m,R[2],R[3]);mc.fillRect(x0,y0,x1-x0,y1-y0)}
      mc.filter='none';oc.globalCompositeOperation='destination-in';oc.drawImage(mk,0,0);oc.globalCompositeOperation='source-over';c.drawImage(o,0,0)}
    if(sc.defocus){const D=sc.defocus;const o=tmp('DEF',w,h),oc=o.getContext('2d');oc.globalCompositeOperation='source-over';oc.clearRect(0,0,w,h);
      oc.filter='blur(24px) brightness(.62) saturate(.6)';oc.drawImage(im,m.ox,m.oy,m.dw,m.dh);oc.filter='none';const [x0,y0]=P(m,D.u0??0,D.v0??0),[x1,y1]=P(m,D.u1??0,D.v1??0);
      oc.globalCompositeOperation='destination-in';const g=D.v0!==undefined?oc.createLinearGradient(0,y0,0,y1):oc.createLinearGradient(x0,0,x1,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,1)');oc.fillStyle=g;oc.fillRect(0,0,w,h);
      oc.globalCompositeOperation='source-over';c.drawImage(o,0,0)}
    if(sc.lights){c.save();c.globalCompositeOperation='screen';sc.lights.pts.forEach(([u,v,r],k)=>{const lv=lampLevel(tau,sc.lights.on+k*(sc.lights.step??0.2));if(lv<=0)return;
        const [x,y]=P(m,u,v);const R=r*m.dw;const g=c.createRadialGradient(x,y,0,x,y,R);g.addColorStop(0,`rgba(255,214,140,${0.55*lv})`);g.addColorStop(0.35,`rgba(245,175,85,${0.22*lv})`);g.addColorStop(1,'rgba(240,160,70,0)');c.fillStyle=g;c.fillRect(x-R,y-R,2*R,2*R)});c.restore()}
    if(sc.fx)for(const f of sc.fx)FX[f.k](c,f,tau,m,w,h);
  }
  else if(sc.type==='still'){
    const im=await loadImg(IA+sc.img); if(!im){c.restore();return}
    let z=lerp(sc.z[0],sc.z[1],e); if(sc.zi) z*=1+sc.zi*(1-eOutExpo(clamp(tau/0.3)));
    const cx=lerp(sc.c[0][0],sc.c[1][0],e), cy=lerp(sc.c[0][1],sc.c[1][1],e); const par=(sc.par??16)*(e-0.5);
    const mb=cover(im,w,h,z,cx,cy,-par,-par*0.25);
    c.filter=sc.fg?`blur(${sc.bgblur??1.4}px)`:'none';c.drawImage(im,mb.ox,mb.oy,mb.dw,mb.dh);c.filter='none';
    let m=mb;
    if(sc.fg){const z2=z*(1+(sc.fgz??0.014));const mf=cover(im,w,h,z2,cx,cy,par,par*0.25);
      const o=tmp('FG',w,h),oc=o.getContext('2d');oc.globalCompositeOperation='source-over';oc.clearRect(0,0,w,h);oc.drawImage(im,mf.ox,mf.oy,mf.dw,mf.dh);
      const [x,y]=P(mf,sc.fg.u,sc.fg.v);const rx=sc.fg.rx*mf.dw,ry=sc.fg.ry*mf.dh;oc.globalCompositeOperation='destination-in';oc.save();oc.translate(x,y);oc.scale(1,ry/rx);
      const g=oc.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(0.7,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');oc.fillStyle=g;oc.fillRect(-rx,-rx,2*rx,2*rx);oc.restore();
      oc.globalCompositeOperation='source-over';c.drawImage(o,0,0);m=mf}
    if(sc.fx)for(const f of sc.fx)FX[f.k](c,f,tau,m,w,h);
  }
  else if(sc.type==='cols'||sc.type==='rows'){
    if(sc.under) await drawScene(sc.under,t,c,w,h);
    const n=sc.items.length,gap=sc.gap??8,top=sc.top||0;const horiz=sc.type==='cols';
    const cw=horiz?(w-gap*(n-1))/n:w, ch=horiz?h-top:(h-top-gap*(n-1))/n;
    for(let k=0;k<n;k++){const it=sc.items[k];let off=0;
      if(sc.cascade){const q=prog(t,sc.t0+(sc.cascade.d||0)+k*0.12,0.55,eOutExpo);off=(horiz?-h:-w)*(1-q)}
      const x=horiz?k*(cw+gap):off, y=horiz?top+off:top+k*(ch+gap);
      c.save();c.translate(Math.round(x),Math.round(y));
      await drawScene({...it,t0:sc.t0,t1:sc.t1},t,c,Math.round(cw),Math.round(ch));c.restore()}
  }
  else if(sc.type==='xfade'){ // duas imagens em dissolve lento
    await drawScene({...sc.a,t0:sc.t0,t1:sc.t1},t,c,w,h);
    const a=clamp((tau-(sc.at||1.0))/(sc.ad||1.0));if(a>0){const o=tmp('XF',w,h),oc=o.getContext('2d');oc.clearRect(0,0,w,h);
      await drawScene({...sc.b,t0:sc.t0,t1:sc.t1},t,oc,w,h);c.globalAlpha=eInOut(a);c.drawImage(o,0,0);c.globalAlpha=1}
  }
  if(sc.dark){c.fillStyle=`rgba(30,26,31,${sc.dark})`;c.fillRect(0,0,w,h)}
  c.restore();
}
const DIS=0.4, TR=0.24;
async function renderScenes(list,t,c,w,h){
  let i=list.findIndex(s=>t>=s.t0&&t<s.t1);if(i<0)i=t<list[0].t0?0:list.length-1;const sc=list[i];const into=t-sc.t0;
  if(i>0&&sc.intro==='dissolve'&&into<DIS){const p=into/DIS;const A=tmp('LA',w,h),B=tmp('LB',w,h);const ac=A.getContext('2d'),bc=B.getContext('2d');
    ac.fillStyle=BG;ac.fillRect(0,0,w,h);bc.fillStyle=BG;bc.fillRect(0,0,w,h);
    await drawScene(list[i-1],t,ac,w,h);await drawScene(sc,t,bc,w,h);
    const za=1+0.05*p;c.drawImage(A,w/2-w*za/2,h/2-h*za/2,w*za,h*za);const zb=1.05-0.05*eOutCubic(p);c.globalAlpha=eInOut(p);c.drawImage(B,w/2-w*zb/2,h/2-h*zb/2,w*zb,h*zb);c.globalAlpha=1;return}
  if(i>0&&sc.intro==='whip'&&into<TR){const p=into/TR,e=eInOut(p);const A=tmp('LA',w,h),B=tmp('LB',w,h);const ac=A.getContext('2d'),bc=B.getContext('2d');
    ac.fillStyle=BG;ac.fillRect(0,0,w,h);bc.fillStyle=BG;bc.fillRect(0,0,w,h);await drawScene(list[i-1],t,ac,w,h);await drawScene(sc,t,bc,w,h);
    const bl=0.24*w*Math.sin(p*Math.PI);const n=9;for(const [L,dx] of [[A,-e*w],[B,(1-e)*w]]){for(let k=0;k<n;k++){c.globalAlpha=k==0?1:1/(k+1);c.drawImage(L,dx+bl*(k/(n-1)-.5),0)}}c.globalAlpha=1;return}
  await drawScene(sc,t,c,w,h);
}

// ---------- texto (DOM declarativo) ----------
// .g[data-t0][data-t1]: grupo visivel no intervalo, sai em 0,12 s com desfoque.
// filhos [data-a]: mask | pop | blur | tarja | brush | fade | num | lsp ; data-d = atraso a partir de t0; data-u = duracao
const OUT=0.12;
function outA(t,t1,d=OUT){return 1-clamp((t-(t1-d))/d)}
function anim(el,t,s){const a=el.dataset.a,u=+(el.dataset.u||0);
  if(a==='mask'){const p=prog(t,s,u||.35);el.style.transform=`translateY(${(1-p)*112}%)`}
  else if(a==='pop'){const p=prog(t,s,u||.28,eOutBack);el.style.opacity=s<=0?1:clamp((t-s)/0.07);el.style.transform=`scale(${1.08-0.08*p})`;el.style.transformOrigin=el.dataset.o||'left center'}
  else if(a==='blur'){const p=prog(t,s,u||.3,eOutCubic);el.style.opacity=p;el.style.filter=`blur(${(1-p)*16}px)`;el.style.transform=`scale(${1.06-0.06*p})`;el.style.transformOrigin=el.dataset.o||'left bottom'}
  else if(a==='tarja'){const p=prog(t,s,u||.3);el.style.clipPath=`inset(0 ${(1-p)*100}% 0 0)`}
  else if(a==='brush'){const p=prog(t,s,u||.3,eOutCubic);const path=el.querySelector('path');const L=path.getTotalLength();path.style.strokeDasharray=L;path.style.strokeDashoffset=L*(1-p)}
  else if(a==='fade'){const p=prog(t,s,u||.3,eOutCubic);el.style.opacity=p;el.style.transform=`translateY(${(1-p)*22}px)`;el.style.filter=`blur(${(1-p)*7}px)`}
  else if(a==='num'){const p=prog(t,s,u||.35,eOutBack);el.style.opacity=clamp((t-s)/0.08);el.style.transform=`scale(${0.4+0.6*p})`;el.style.transformOrigin='center center'}
  else if(a==='lsp'){const p=prog(t,s,u||.35);el.style.letterSpacing=`${lerp(.3,+(el.dataset.ls||.02),p)}em`;el.style.opacity=clamp((t-s)/0.15);el.style.filter=`blur(${(1-p)*8}px)`}
}
function drawText(t){
  document.querySelectorAll('#ui .g').forEach(g=>{const t0=+g.dataset.t0,t1=+g.dataset.t1;
    if(t<t0-0.0001||t>=t1){g.style.opacity=0;return}
    const o=g.dataset.noout?1:outA(t,t1);g.style.opacity=o*(+(g.dataset.op||1));g.style.filter=g.dataset.noout?'':`blur(${(1-o)*12}px)`;
    g.querySelectorAll('[data-a]').forEach(el=>anim(el,t,t0+(+(el.dataset.d||0))))});
}
function drawEnd(t){const ed=$('end');if(!ed)return;const E=+ed.dataset.t0;if(t<E-0.15){ed.style.opacity=0;return}
  const p=prog(t,E-0.15,.3,eOutCubic);ed.style.opacity=p;
  const g=$('endglow').getContext('2d');const ew=$('endglow').width,eh=$('endglow').height;g.clearRect(0,0,ew,eh);g.fillStyle=BG;g.fillRect(0,0,ew,eh);
  const ly=+($('endglow').dataset.gy||eh*0.3);const gg=g.createRadialGradient(ew/2,ly,0,ew/2,ly,ew*0.72);gg.addColorStop(0,'rgba(232,176,75,.14)');gg.addColorStop(1,'rgba(232,176,75,0)');g.fillStyle=gg;g.fillRect(0,0,ew,eh);
  const q=prog(t,E-0.05,.5,eOutCubic);const lb=$('logoBox');lb.style.opacity=q;lb.style.filter=`blur(${(1-q)*12}px)`;lb.style.transform=`scale(${1.06-0.06*q+0.015*clamp((t-E)/2.5)})`;
  const sx=lerp(-60,160,clamp((t-(E+0.45))/0.9));$('sheen').style.background=`linear-gradient(105deg, rgba(255,226,160,0) ${sx-30}%, rgba(255,236,190,.85) ${sx}%, rgba(255,226,160,0) ${sx+30}%)`;
  ed.querySelectorAll('[data-e]').forEach(el=>{const r=prog(t,E+(+el.dataset.e),.3,eOutCubic);el.style.opacity=r;el.style.transform=`translateY(${(1-r)*22}px)`;el.style.filter=`blur(${(1-r)*7}px)`});
  const pl=$('pill');if(pl){const ph=t>=E+0.8?((t-E-0.8)%1.0):1;pl.style.transform=`scale(${1+0.04*Math.sin(clamp(ph/0.35)*Math.PI)})`;
    pl.style.boxShadow=`0 10px 40px rgba(232,176,75,${.3+.3*Math.sin(clamp(ph/0.35)*Math.PI)}), 0 0 0 ${clamp(ph/0.6)*24}px rgba(232,176,75,${.35*(1-clamp(ph/0.6))})`}
}
function drawWM(t){const wm=$('wm');if(!wm)return;const a=+wm.dataset.t0,b=+wm.dataset.t1;wm.style.opacity=(t>=a&&t<b)?0.6*Math.min(prog(t,a+0.1,.4,eOutCubic),outA(t,b,.2)):0}
// ---------- utilitarios de tela ----------
function scrim(c,y0,y1,a0,a1){const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,`rgba(20,16,20,${a0})`);g.addColorStop(1,`rgba(20,16,20,${a1})`);c.fillStyle=g;c.fillRect(0,Math.min(y0,y1),W,Math.abs(y1-y0))}
function vign(c,a=.5){const g=c.createRadialGradient(W/2,H*0.48,Math.min(W,H)*0.3,W/2,H*0.5,Math.max(W,H)*0.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(10,6,10,${a})`);c.fillStyle=g;c.fillRect(0,0,W,H)}

window.initComp=function(){W=CONF.W;H=CONF.H;cv=$('cv');cv.width=W;cv.height=H;cv.style.width=W+'px';cv.style.height=H+'px';ctx=cv.getContext('2d');
  document.documentElement.style.width=W+'px';document.documentElement.style.height=H+'px';document.body.style.width=W+'px';document.body.style.height=H+'px';
  const eg=$('endglow');if(eg){eg.width=W;eg.height=H}};
window.renderFrame=async function(f){const t=f/FPS;ctx.fillStyle=BG;ctx.fillRect(0,0,W,H);
  if(CONF.draw)await CONF.draw(t);else await renderScenes(CONF.scenes,t,ctx,W,H);
  if(CONF.post)CONF.post(t);drawWM(t);drawText(t);if(CONF.ui)CONF.ui(t);drawEnd(t);return true};
