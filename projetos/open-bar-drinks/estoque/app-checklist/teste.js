// Teste geral do app. Uso: NODE_PATH=/opt/node-tools/node_modules node teste.js [pasta das capturas]
const {chromium,execFileSync,path,fs,CAP,html,XLS,placar,ok,espera,loja,conta,celular,T,a,val,lado,pequenos}=require('./teste-base.js');
(async()=>{
  const br=await chromium.launch({executablePath:process.env.CHROMIUM||undefined});let p=await celular(br);
  // (a) planilha x app
  const plan=JSON.parse(execFileSync('python3',['-I','-c',`
import openpyxl,json,sys
s=openpyxl.load_workbook(sys.argv[1])['Modelo padrão'];o=[]
for c in range(1,12,2):
  cat=None
  for r in range(1,31):
    t=s.cell(r,c).value;i=s.cell(r,c+1).value
    if isinstance(t,str) and not t.startswith('CARTA'): cat=t.strip()
    if i is not None: o.append([cat,str(i)])
print(json.dumps(o))`,XLS]).toString());
  const DE={'UTENSÍLIOS':'utensilios',VIDROS:'vidros',COPOS:'copos','DESCARTÁVEIS':'descartaveis',UNIFORMES:'uniformes',LIMPEZA:'limpeza','BEBIDAS DESTILADAS':'destiladas','BEBIDAS OUTROS':'outros',LICORES:'licores',XAROPES:'xaropes','ADOÇANTES':'adocantes',CREMES:'cremes','SUCOS/ REFRIS/ÁGUA':'sucos',COMPLEMENTOS:'complementos',FRUTAS:'frutas'};
  const GR={'Copos baixo':'Copos baixos','Canudos biodeg.':'Canudos biodegradáveis','Detergente + espoja':'Detergente + esponja',"Amareto Del' Orso":'Amaretto Dell’Orso','Curaçau':'Curaçao',Cramberry:'Cranberry','Açucar Magro':'Açúcar magro','Limão Sic.':'Limão siciliano','Noz moscada':'Noz-moscada'};
  const it=await p.evaluate(()=>__catalogo.ITENS.filter(i=>i.r!=='gelo')),n=s=>s.trim().toLowerCase(),app=new Set(it.map(i=>i.cat+'|'+n(i.nome)));
  const falta=plan.filter(([c,i])=>!app.has(DE[c]+'|'+n(GR[i.trim()]||i)));
  const pl=new Set(plan.map(([c,i])=>DE[c]+'|'+n(GR[i.trim()]||i))),sobra=[...app].filter(x=>!pl.has(x));
  ok('a. todos os itens da planilha estão no app, na categoria certa',!falta.length&&!sobra.length&&plan.length===it.length&&new Set(it.map(i=>i.id)).size===it.length,`planilha ${plan.length}, app ${it.length}, faltando ${JSON.stringify(falta)}, sobrando ${JSON.stringify(sobra)}`);
  const cont={};plan.forEach(([c])=>cont[c]=(cont[c]||0)+1);console.log('       por categoria:',JSON.stringify(cont));
  const kit=JSON.parse(execFileSync('python3',['-I','-c',`
import openpyxl,json,sys
s=openpyxl.load_workbook(sys.argv[1])['Kit por bartender'];print(json.dumps([[s.cell(r,1).value,bool(s.cell(r,2).value)] for r in range(2,26)]))`,XLS]).toString());
  const ruim=kit.filter(([t,o],k)=>{const x=k===23?it.find(i=>i.nome==='Açucareiro'):it[k];return x.r!==(parseInt(t)||0)||!!x.opt!==o||n(x.nome).slice(0,4)!==n(t.replace(/^\d+ /,'')).slice(0,4)});
  ok('a2. kit por bartender igual ao da planilha (24 linhas, número e "caso necessário")',!ruim.length,JSON.stringify(ruim));

  ok('vazio: só um botão "Novo evento"',await p.locator('main button').count()===1);await p.screenshot({path:CAP+'/01-vazio.png'});
  // (b)
  await T(p,a('novo'));await T(p,a('salva'));ok('sem nome não salva e avisa',await p.isVisible('#fe'));
  await p.fill('#f-nome','Evento de teste');await T(p,a('b+'));await T(p,a('b+'));
  await T(p,a('carta'));for(const [k,x] of ['A','B','C'].entries()){await T(p,a('mais'));await p.fill('#d-'+k,'Drink '+x)}
  await T(p,a('prontoCarta'));for(const k of[0,1])await p.selectOption('#c-'+k,{label:'Copos longos'});await T(p,a('okCarta'));
  ok('formulário: toque e letra',!(await pequenos(p)).length,JSON.stringify(await pequenos(p)));await p.screenshot({path:CAP+'/02-form.png',fullPage:true});
  await p.reload();await espera(250);ok('formulário pela metade sobrevive a recarregar',/Drink A, Drink B, Drink C/.test(await p.innerText('#fdr'))&&await p.inputValue('#f-nome')==='Evento de teste');
  await T(p,a('salva'));await espera(300);
  ok('contagem geral: gelo + 16 obrigatórios + 1 modelo de copo, opcionais fora',(await p.innerText('.prog')).includes('0 de 18'),(await p.innerText('.prog')).replace(/\n/g,' '));
  await p.screenshot({path:CAP+'/03-evento.png'});
  await T(p,a('cat','utensilios'));
  ok('b1. 2 bartenders = 12 coqueteleiras',await val(p,'utensilios-coqueteleiras')==='12');ok('b2. 8 dosadores',await val(p,'utensilios-dosadores')==='8');
  ok('utensílios: toque e letra',!(await pequenos(p)).length,JSON.stringify(await pequenos(p)));await p.screenshot({path:CAP+'/04-utensilios.png'});
  await T(p,a('abreR'));ok('opcional aparece marcado, com sugestão e sem contar',/Opcional.*Sugestão: 12 un/s.test(await p.locator('.row.no').first().innerText()));
  await T(p,a('leva','utensilios-garrafas-de-suco'));ok('opcional entra ao tocar em Levar',await val(p,'utensilios-garrafas-de-suco')==='12');
  await T(p,a('ev'));await T(p,a('cat','copos'));ok('copos = 12 x 2 drinks x 2 bartenders = 48',await val(p,'copos-copos-longos')==='48');
  await T(p,a('ev'));await T(p,a('cat','destiladas'));ok('b3. meta de 24 L de destilados, sem dividir sozinho',/Meta: 24 L/.test(await p.innerText('#meta'))&&await p.locator('.stp').count()===0);
  await T(p,a('leva','destiladas-vodka'));await p.fill('#n-destiladas-vodka','10,5');await T(p,a('leva','destiladas-gin'));await espera(100);
  ok('soma da meta (10,5 + 1)',/colocou 11,5 L\. Faltam 12,5 L/.test(await p.innerText('#meta')),(await p.innerText('#meta')).replace(/\n/g,' '));
  await T(p,a('det','destiladas-gin'));await p.selectOption('#g-u','garrafas');await p.fill('#g-tam','0,75');await p.fill('#g-obs','Comprar na sexta');await T(p,a('fecha'));await espera(100);
  ok('garrafa de 0,75 L entra na soma e observação aparece',/11,25 L/.test(await p.innerText('#meta'))&&/Comprar na sexta/.test(await p.innerText('main')));await p.screenshot({path:CAP+'/05-destilados.png'});
  // (c)
  await T(p,a('ev'));await T(p,a('cat','utensilios'));for(let i=0;i<3;i++)await T(p,a('q-','utensilios-coqueteleiras'));
  await T(p,a('ok','utensilios-dosadores'));await T(p,a('ev'));await T(p,a('opcoes'));await p.screenshot({path:CAP+'/11-opcoes.png'});await T(p,a('edita'));await T(p,a('b+'));await T(p,a('salva'));await T(p,a('cat','utensilios'));
  ok('c. edição à mão (9) fica depois de mudar para 3 bartenders',await val(p,'utensilios-coqueteleiras')==='9');
  ok('c2. o que já estava separado avisa que agora falta mais',/Já separou 8, faltam 4/.test(await p.innerText('main')));
  // (d)
  await T(p,a('ok','utensilios-macerador'));await T(p,a('ok','utensilios-coqueteleiras'));await espera(700);await p.reload();await espera(400);
  const press=async(q,id)=>q.getAttribute(a('ok','utensilios-'+id),'aria-pressed');
  ok('d. marcado continua marcado depois de recarregar',await press(p,'macerador')==='true'&&await press(p,'coqueteleiras')==='true');
  await p.evaluate(()=>localStorage.clear());const p2=await celular(br,{colorScheme:'dark'});await T(p2,'.card');await T(p2,a('cat','utensilios'));await espera(200);
  ok('d2. segundo celular (sem nada guardado) recebe tudo do banco',await press(p2,'macerador')==='true');
  // dois ao mesmo tempo no mesmo item
  await T(p2,a('ok','utensilios-facas'));await T(p,a('det','utensilios-facas'));await p.fill('#g-obs','Afiar antes');await T(p,a('fecha'));await espera(500);
  ok('dois celulares no mesmo item não se apagam',await press(p,'facas')==='true'&&/Afiar antes/.test(await p2.innerText('main')));
  // (e)
  await p.context().setOffline(true);await espera(50);await T(p,a('ok','utensilios-tabua'));await espera(100);
  ok('e1. sem internet: avisa e marca mesmo assim',/Sem internet/.test(await p.innerText('#st'))&&await press(p,'tabua')==='true'&&await p.isVisible('#st2'),await p.innerText('#st'));
  ok('e2. o outro celular ainda não vê',await press(p2,'tabua')==='false');await p.screenshot({path:CAP+'/06-sem-internet.png'});
  await T(p2,a('ok','utensilios-strainer'));await espera(200);
  await p.context().setOffline(false);await espera(800);
  ok('e3. voltou: envia e o outro celular recebe',await press(p2,'tabua')==='true'&&await p.innerText('#st')==='Salvo');ok('e4. e recebe o que o outro fez nesse meio-tempo',await press(p,'strainer')==='true');
  await p.context().setOffline(true);await T(p,a('ok','utensilios-barmats'));await espera(100);const k=await p.evaluate(()=>JSON.parse(localStorage['wh-checklist-1']).fila);ok('e5. o que falta enviar fica gravado no celular',Object.keys(k).length===1);await p.context().setOffline(false);await espera(500);
  // próprio, busca, falta separar, copiar
  await T(p,a('meu'));await p.fill('#h-nome','<b>Guarda-sol</b>');await p.fill('#h-q','2');await T(p,a('criaItem'));await espera(100);ok('item próprio (texto não vira código)',/<b>Guarda-sol<\/b>/.test(await p.innerText('main')));
  await T(p,a('ev'));await p.fill('#busca','limao');await espera(50);ok('busca sem acento',await p.locator('.row').count()===2);await p.fill('#busca','');await espera(50);
  const n1=await p.innerText(a('falta'));await T(p,a('falta'));const nl=await p.locator('.row').count();ok('falta separar lista só o que falta',n1.includes(`(${nl})`)&&await p.locator('.row.ok').count()===0,n1);
  await T(p,a('ev'));await p.context().grantPermissions(['clipboard-read','clipboard-write']);await T(p,a('copia'));await espera(100);
  ok('1. copiar avisa na tela o que não olhou, sem ir no texto',/Você ainda não olhou: Vidros e mais \d+$/.test(await p.innerText('#cpend'))&&!(await p.evaluate(()=>navigator.clipboard.readText())).includes('não olhou'));await p.screenshot({path:CAP+'/12-copiar.png'});await T(p,'#dg '+a('fecha'));
  const tx=await p.evaluate(()=>navigator.clipboard.readText());ok('copiar lista',tx.includes('*Utensílios*\n- Coqueteleiras: 9')&&tx.includes('1. Drink A (copos longos)')&&!tx.includes('Bisnagas'));console.log('--- texto copiado\n'+tx+'\n---');
  // volta
  await T(p,a('opcoes'));await T(p,a('volta'));await T(p,a('cat','utensilios'));await T(p,a('v-','utensilios-coqueteleiras'));await T(p,a('v-','utensilios-coqueteleiras'));await T(p,a('vok','utensilios-macerador'));await espera(50);
  ok('volta: diferença aparece',/Não voltou: 2 un/.test(await p.innerText('main'))&&/Voltou tudo: 3 un/.test(await p.innerText('main')));await p.screenshot({path:CAP+'/07-volta.png'});await T(p,a('ev'));ok('volta: resumo',/Coqueteleiras: 2 un/.test(await p.innerText('main')));await p.screenshot({path:CAP+'/08-volta-resumo.png'});await T(p,a('ida'));
  // duplicar, apagar, desfazer
  const antes=[...loja.keys()].length;await T(p,a('opcoes'));await T(p,a('dup'));await T(p,a('cancela'));await espera(300);ok('2. duplicar e cancelar não deixa cópia',[...loja.keys()].length===antes&&/Evento de teste$/.test((await p.innerText('h1')).trim()));
  await T(p,a('opcoes'));await T(p,a('dup'));await p.reload();await espera(200);await T(p,a('salva'));await espera(400);await T(p,a('cat','utensilios'));ok('duplicar leva quantidades, não leva marcações',await val(p,'utensilios-coqueteleiras')==='9'&&await p.locator('.row.ok').count()===0);
  await T(p,a('ev'));await T(p,a('opcoes'));await T(p,a('apaga'));await T(p,a('fecha'));ok('apagar pede confirmação',await p.isVisible(a('opcoes')));await T(p,a('opcoes'));await T(p,a('apaga'));await T(p,a('apagaSim'));await espera(400);ok('apagado some',await p.locator('.card').count()===1);
  await T(p,a('desfaz'));await espera(300);ok('desfazer traz de volta',await p.locator('.card').count()===2);await espera(3500);await p.screenshot({path:CAP+'/09-lista.png'});
  // (f) 360 px, telas todas, claro e escuro
  const s=await celular(br,{viewport:{width:360,height:640}}),r=[],peq=[];const ve=async x=>{r.push([x,await lado(s)]);peq.push(...await pequenos(s))};
  await ve('lista');await T(s,'.card');await espera(200);await ve('evento');for(const c of Object.values(DE)){await T(s,a('cat',c));if(await s.locator(a('abreR')).count()&&await s.getAttribute(a('abreR'),'aria-expanded')==='false')await T(s,a('abreR'));await ve(c);await T(s,a('ev'))}
  await T(s,a('falta'));await ve('falta');await T(s,a('ev'));await T(s,a('opcoes'));await ve('opções');await T(s,a('volta'));await ve('volta');await T(s,a('ida'));await T(s,a('opcoes'));await T(s,a('edita'));await ve('form');
  ok('f. sem rolagem lateral em 360 px ('+r.length+' telas)',r.every(x=>x[1]<=0),JSON.stringify(r.filter(x=>x[1]>0)));ok('f2. todos os toques com 44 px ou mais, campos com 16 px ou mais',!peq.length,JSON.stringify([...new Set(peq)]));
  await p2.screenshot({path:CAP+'/10-escuro.png'});
  // sem banco nenhum
  const z=await br.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});await z.route('**/*',q=>q.request().url()==='https://app.teste/'?q.fulfill({contentType:'text/html',body:html}):q.abort());const zp=await z.newPage();await zp.goto('https://app.teste/');await espera(200);
  ok('sem banco: funciona e avisa',/só neste celular/.test(await zp.innerText('#st')));await T(zp,a('novo'));await zp.fill('#f-nome','X');await T(zp,a('salva'));await zp.reload();ok('sem banco: guarda no celular',/X/.test(await zp.innerText('header')));
  // melhorias 1, 3, 6 e 7 em um evento de uma categoria só
  loja.clear();const m=await celular(br);await T(m,a('novo'));await m.fill('#f-nome','Pequeno');await T(m,a('salva'));await espera(200);
  const eid=[...loja.keys()][0];ok('6. convidados vazio grava vazio',loja.get(eid).convidados===null);
  await T(m,a('opcoes'));await T(m,'#dg '+a('edita'));ok('6b. e continua vazio ao editar',await m.inputValue('#f-convidados')==='');const g=conta.n;await T(m,a('salva'));await espera(150);ok('6c. salvar sem mudar nada não grava nada',conta.n===g);
  await T(m,a('cat','frutas'));await T(m,a('leva','frutas-limao'));await T(m,a('ok','frutas-limao'));await T(m,a('ev'));
  const av=await m.innerText('#pend');ok('1a. tudo marcado, mas avisa as 15 categorias não olhadas',/Você ainda não olhou/.test(av)&&/Licores/.test(av)&&!/Frutas/.test(av)&&/Falta olhar \(15\)/.test(await m.innerText('footer')));await m.screenshot({path:CAP+'/13-nao-olhou.png'});
  await T(m,'#pend '+a('cat','licores'));ok('1b. toque leva à categoria',/Licores/.test(await m.innerText('h1')));await m.screenshot({path:CAP+'/14-licores.png'});
  await T(m,a('sem'));await espera(200);ok('1c. "não vou levar nada" tira do aviso e grava',!/Licores/.test(await m.innerText('#pend'))&&/Falta olhar \(14\)/.test(await m.innerText('footer'))&&loja.get(eid).sem_licores===true);
  await T(m,a('desfaz'));await espera(100);ok('1d. dá para desfazer',/Licores/.test(await m.innerText('#pend')));
  await T(m,a('cat','vidros'));ok('3. botão "O que vai neste kit?" nos 3 kits',await m.locator('.kit').count()===3);await m.screenshot({path:CAP+'/15-kits.png'});await T(m,'.kit');await m.fill('#g-kit','2 vasos');await T(m,a('fecha'));await espera(150);ok('3b. conteúdo do kit aparece e grava',/2 vasos/.test(await m.innerText('main'))&&loja.get('config/kits')['vidros-kit-1']==='2 vasos');await T(m,a('ev'));
  for(let k=0;k<15;k++){await T(m,'footer .big');await T(m,a('sem'));await espera(30)}
  ok('1e. sem nada pendente, aí sim "Tudo separado"',/Tudo separado/.test(await m.innerText('footer'))&&!await m.isVisible('#pend'));await T(m,a('cat','copos'));ok('1f. pode desmarcar',await m.isVisible(a('semNao')));
  ok('7. cores sem light-dark()',!html.includes('light-dark('));
  // dados gravados pela versão 1 (banco e celular), abertos nesta versão
  const v1=JSON.parse(fs.readFileSync(path.join(__dirname,'teste-dados-v1.json'),'utf8'));loja.clear();v1.banco.forEach(([k,d])=>loja.set(k,d));const foto=JSON.stringify([...loja]);
  const w=await celular(br);const confere=async()=>{await T(w,'.card');await espera(150);const x=[(await w.innerText('.prog')).match(/\d+ de \d+/)[0]];await T(w,a('cat','utensilios'));await espera(100);x.push(await val(w,'utensilios-dosadores'),await press(w,'coqueteleiras'),/Item meu/.test(await w.innerText('main')),/Obs antiga/.test(await w.innerText('main')));await T(w,a('ev'));await T(w,a('cat','destiladas'));x.push(await val(w,'destiladas-vodka'));await T(w,a('ev'));return x.join()};
  const quer=v1.progresso.replace('19','20')+',7,true,true,true,10.5'.replace('.',',');const r1=await confere();ok('v1. evento da versão anterior abre igual, com o gelo a mais',r1===quer,r1);ok('v1b. só abrir não altera nada no banco',JSON.stringify([...loja])===foto);
  await T(w,a('opcoes'));await T(w,a('edita'));ok('v1c. convidados 0 antigo aparece vazio',await w.inputValue('#f-convidados')==='');await T(w,a('cancela'));
  const w2=await celular(br,{},v1.celular);await espera(900);
  ok('v1e. e a tela em que ele estava reabre',/Utensílios/.test(await w2.innerText('h1'))&&await press(w2,'tabua')==='true');ok('v1d. marcação que estava na fila da versão anterior é enviada',v1.fila.every(([k,d])=>Object.keys(d).every(c=>loja.get(k)[c]===d[c])),JSON.stringify(v1.fila));
  const er=[p,p2,s,m,w,w2].flatMap(x=>x.erros);ok('nenhum erro de script',!er.length,er.join(' ; '));console.log('gravações no banco falso:',conta.n);
  await br.close();console.log(placar.falhas?`\n${placar.falhas} FALHA(S)`:'\nTUDO PASSOU');process.exit(placar.falhas?1:0);
})().catch(e=>{console.error(e);process.exit(1)});
