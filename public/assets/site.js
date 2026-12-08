/* DUOCAPITAL · comportamiento de la portada. Todo el contenido existe en el HTML;
   este archivo solo agrega interacción (si falla, la página se sigue leyendo completa). */
(()=>{
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const Z=[{k:'cap',n:'Tecnipro',a:'Capacitación'},{k:'con',n:'Consultores',a:'Consultoría'},{k:'tal',n:'Talento',a:'Selección'},{k:'lab',n:'Labs',a:'Automatización'}];
const C={ink:'#0e1116',cap:'#ff9f1c',con:'#2d5bff',tal:'#d92d45',lab:'#008765'};
const root=document.documentElement,hero=$('#hero');
const ENDPOINT='https://contacto.duocapital.cl/enviar';

/* cabecera */
const hd=$('#hd'),prog=$('#prog'),mb=$('#mb');
let sTick=false;
const onScroll=()=>{sTick=false;const y=scrollY,m=root.scrollHeight-innerHeight;hd.classList.toggle('sc',y>8);prog.style.transform=`scaleX(${m>0?Math.min(1,y/m):0})`};
addEventListener('scroll',()=>{if(!sTick){sTick=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();
const closeMenu=()=>{hd.classList.remove('op');mb.setAttribute('aria-expanded','false');mb.setAttribute('aria-label','Abrir menú')};
mb.addEventListener('click',()=>{const o=hd.classList.toggle('op');mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Cerrar menú':'Abrir menú')});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&hd.classList.contains('op')){closeMenu();mb.focus()}});

/* puertas */
const doors=$$('.door'),wide=matchMedia('(min-width:1100px)');
const openDoor=(i,go)=>{doors.forEach((d,j)=>d.classList.toggle('open',j===i));if(go)$('#caminos').scrollIntoView({behavior:RM?'auto':'smooth'})};
doors.forEach((d,i)=>{
d.addEventListener('mouseenter',()=>{if(wide.matches)openDoor(i)});
d.addEventListener('focusin',()=>openDoor(i));
d.addEventListener('click',()=>openDoor(i));
});
$$('[data-z]').forEach(a=>{if(a.closest('.zl')||a.closest('.res'))return;a.addEventListener('click',()=>{const z=+a.dataset.z;if(a.getAttribute('href')==='#contacto'){fa.value=z;upF()}else{openDoor(z)}closeMenu()})});
$$('#nav a').forEach(a=>a.addEventListener('click',closeMenu));

/* campo de barras */
const cv=$('#field'),cx=cv.getContext('2d');
let W=0,H=0,BW=9,IG=5,pairs=[],mx=null,hov=-1,rtZ=-1,autoZ=0,vis=false,raf=0;
let t0=null;const boost=[0,0,0,0];
const seed=n=>{let s=11;return Array.from({length:n},()=>(s=s*16807%2147483647)/2147483647)};
const layout=()=>{
const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);
W=r.width;H=r.height;if(!W||!H)return;
cv.width=Math.round(W*d);cv.height=Math.round(H*d);cx.setTransform(d,0,0,d,0,0);
const sm=W<700;BW=sm?6:10;IG=sm?3:5;const pg=sm?7:10,pw=BW*2+IG+pg,zw=W/4,zg=sm?12:28;
const per=Math.max(2,Math.floor((zw-zg+pg)/pw)),rnd=seed(per*4);pairs=[];
for(let z=0;z<4;z++){const span=per*pw-pg,x0=z*zw+(zw-span)/2;for(let k=0;k<per;k++){const g=z*per+k;pairs.push({z,x:x0+k*pw,g,r:rnd[g]})}}
draw(performance.now());
};
const bar=(x,y,w,h)=>{if(h<1)return;cx.beginPath();if(cx.roundRect)cx.roundRect(x,y,w,h,w/2);else cx.rect(x,y,w,h);cx.fill()};
function draw(now){
if(t0===null&&vis&&W)t0=now;
const t=t0===null?0:(now-t0)/1000,tg=[0,0,0,0];let dim=0;
if(hov>=0){tg[hov]=1;dim=.72}else if(rtZ>=0){tg[rtZ]=1;dim=.72}else if(autoZ>=0){tg[autoZ]=.45;dim=.25}
for(let z=0;z<4;z++)boost[z]+=RM?tg[z]-boost[z]:(tg[z]-boost[z])*.07;
const f=Math.max(...boost);
cx.clearRect(0,0,W,H);
for(const p of pairs){
const k=RM?1:Math.min(1,Math.max(0,(t-.1-p.g*.012)/1.1)),e=1-(1-k)**3;
let v=.3+.4*p.r,gm=0;
if(!RM)v+=.03*Math.sin(t*.75+p.g*.4);
if(mx!==null){const dx=p.x+BW-mx;gm=Math.exp(-(dx*dx)/24200);v+=.3*gm}
v=Math.min(.97,v+.2*boost[p.z])*e;
const th=H*v,sh=th*.618,a=Math.max(.12,1-dim*(f-boost[p.z]));
cx.globalAlpha=(.5+.5*boost[p.z])*a;cx.fillStyle=C[Z[p.z].k];bar(p.x,H-sh,BW,sh);
cx.globalAlpha=Math.min(1,.1+.78*boost[p.z]*a+.5*gm);cx.fillStyle=C.ink;bar(p.x+BW+IG,H-th,BW,th);
}
cx.globalAlpha=1;
}
const loop=now=>{draw(now);raf=vis&&!document.hidden?requestAnimationFrame(loop):0};
const kick=()=>{if(RM)draw(performance.now());else if(!raf&&vis&&!document.hidden)raf=requestAnimationFrame(loop)};
new ResizeObserver(layout).observe(cv);
new IntersectionObserver(es=>{vis=es[0].isIntersecting;kick()}).observe(cv);
document.addEventListener('visibilitychange',kick);
const zl=$$('#zl button');
const setZL=i=>zl.forEach((b,j)=>b.classList.toggle('on',j===i));
const zoneAt=x=>Math.min(3,Math.max(0,Math.floor(x/(W/4))));
cv.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();mx=e.clientX-r.left;hov=zoneAt(mx);setZL(hov);kick()});
cv.addEventListener('pointerleave',()=>{mx=null;hov=-1;setZL(-1);kick()});
cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect();openDoor(zoneAt(e.clientX-r.left),true)});
zl.forEach((b,i)=>{b.addEventListener('mouseenter',()=>{hov=i;setZL(i);kick()});b.addEventListener('mouseleave',()=>{hov=-1;setZL(-1);kick()});b.addEventListener('focus',()=>{hov=i;setZL(i);kick()});b.addEventListener('blur',()=>{hov=-1;setZL(-1);kick()});b.addEventListener('click',()=>openDoor(i,true))});

/* frase que rota (se detiene con movimiento reducido) */
const NEEDS=[[0,'capacitar a mi equipo con franquicia SENCE'],[1,'convertir mis datos en decisiones'],[2,'contratar a la persona correcta'],[3,'automatizar el trabajo repetitivo'],[0,'un curso a la medida para mi área'],[1,'un tablero de gestión para la gerencia'],[2,'encontrar una jefatura para mi equipo'],[3,'que los reportes se hagan solos']];
const tw=$('#tw');
const setZC=z=>hero.style.setProperty('--zc',`var(--${Z[z].k})`);
const cycle=i=>{
const [z]=NEEDS[i];autoZ=z;if(rtZ<0)setZC(z);kick();
if(RM)return;
setTimeout(()=>{const j=(i+1)%NEEDS.length;tw.classList.add('out');setTimeout(()=>{tw.textContent=NEEDS[j][1];tw.classList.remove('out');cycle(j)},400)},4600);
};
cycle(0);

/* buscador que deriva */
const KW=[
[['capacit',3],['curso',3],['liderazgo',2],['prevenc',2],['seguridad',1],['atencion',1],['venta',1],['comunicaci',1],['idioma',2],['ingles',2],['habilidad',2],['competencia',2],['induccion',2],['normativa',1],['calidad',1],['primeros auxilios',2],['sence',3],['otic',2],['franquicia',2],['excel',2],['power bi',2],['powerbi',2],['taller',2],['relator',2],['formacion',2],['aprend',2],['entren',2],['clase',1],['e-learning',2],['ensen',1],['diplomado',2],['charla',1]],
[['dato',2],['tablero',3],['dashboard',3],['indicador',3],['kpi',3],['gestion',1],['decid',2],['decision',2],['analisis',2],['estrateg',2],['finanz',1],['control',1],['presupuesto',2],['asesor',2],['diagnostic',2],['informacion',1],['ordenar',2],['consultor',2],['medir',1],['gerencia',1]],
[['contrat',3],['seleccion',3],['reclut',3],['cargo',2],['candidat',3],['headhunt',3],['vacante',3],['perfil',1],['entrevist',2],['talento',2],['gerente',1],['jefatura',2],['supervisor',1],['postulant',3],['buscar a',2],['persona correcta',3],['contratacion',3]],
[['automat',3],['agente',3],['bot',2],['robot',2],['flujo',2],['integra',2],['sistema',1],['aplicacion',2],['app',1],['software',2],['rpa',3],['alerta',2],['municip',3],['manual',1],['repetit',3],['correos',1],['planilla',1],['api',1],['solos',2],['solas',2]]];
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const DESC=['Cursos con franquicia SENCE para cualquier área de tu empresa, a la medida de tu equipo.','Tableros, indicadores y asesoría para que la gerencia decida con datos.','Selección de profesionales y jefaturas con evaluación técnica real.','Agentes de IA y automatizaciones que eliminan el trabajo repetitivo.'];
const EX=['Curso con franquicia SENCE','Tablero de gestión para la gerencia','Contratar una jefatura de finanzas','Automatizar reportes semanales'];
const q=$('#q'),res=$('#res');let lastKey='';
const renderRes=()=>{
const v=norm(q.value.trim());
const sc=KW.map(l=>l.reduce((a,[w,p])=>a+(v.includes(w)?p:0),0)),best=v.length<3?-1:Math.max(...sc);
const z=best>0?sc.indexOf(best):-1;
const alt=z<0?null:sc.map((s,i)=>[s,i]).filter(([s,i])=>i!==z&&s>0).sort((a,b)=>b[0]-a[0])[0];
const key=best<0?'ex':z<0?'none':z+'-'+(alt?alt[1]:'');
rtZ=z;setZC(z>=0?z:autoZ);kick();
if(key===lastKey)return;lastKey=key;
if(best<0){res.innerHTML='<small>Prueba con</small><div class="chips">'+EX.map((e,i)=>`<button type="button" class="chip" data-e="${i}">${e}</button>`).join('')+'</div>';$$('.chip',res).forEach(b=>b.addEventListener('click',()=>{q.value=EX[+b.dataset.e];renderRes();q.focus()}));return}
if(z<0){res.innerHTML='<div class="rec"><span class="rs"></span><div><b>Aún no lo tenemos claro</b><p>Cuéntanos un poco más o escríbenos, y te derivamos al equipo correcto.</p><a class="go2" href="#contacto">Escribir al equipo →</a></div></div>';return}
res.innerHTML=`<div class="rec" style="--c:var(--${Z[z].k})"><span class="rs"></span><div><small style="margin:0">Te recomendamos</small><b>${Z[z].n} · ${Z[z].a}</b><p>${DESC[z]}</p><button type="button" class="go2" data-g="${z}">Ver este camino →</button>${alt?`<p class="alt">También podría ayudarte <button type="button" data-g="${alt[1]}">${Z[alt[1]].n}</button></p>`:''}</div></div>`;
$$('button[data-g]',res).forEach(b=>b.addEventListener('click',()=>openDoor(+b.dataset.g,true)));
};
q.addEventListener('input',renderRes);
q.addEventListener('keydown',e=>{if(e.key==='Enter'&&rtZ>=0)openDoor(rtZ,true)});
renderRes();

/* historia */
const sym=$('#sym');
const ioStory=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)sym.dataset.s=e.target.dataset.i}),{rootMargin:'-45% 0px -45% 0px'});
$$('.stp').forEach(s=>ioStory.observe(s));

/* sectores: pestañas sobre paneles que ya están en el HTML */
const tabBtns=$$('#tabs [role=tab]'),panels=$$('.tp');
const selTab=(i,focus)=>{
tabBtns.forEach((b,j)=>{b.setAttribute('aria-selected',j===i);b.tabIndex=j===i?0:-1});
panels.forEach((p,j)=>{p.hidden=j!==i});
if(focus){tabBtns[i].focus();tabBtns[i].scrollIntoView({block:'nearest',inline:'nearest'})}
};
tabBtns.forEach((b,i)=>{b.addEventListener('click',()=>selTab(i));b.addEventListener('keydown',e=>{const n=tabBtns.length;let k=-1;if(e.key==='ArrowRight')k=(i+1)%n;else if(e.key==='ArrowLeft')k=(i+n-1)%n;else if(e.key==='Home')k=0;else if(e.key==='End')k=n-1;if(k>=0){e.preventDefault();selTab(k,true)}})});
selTab(0);

/* clientes: la cinta se arma duplicando las filas del HTML */
const mq=$('#mq'),mqb=$('#mqb');
if(!RM){
$$('.row',mq).forEach(r=>{const h=r.innerHTML;r.insertAdjacentHTML('beforeend',`<span class="dup" aria-hidden="true" style="display:contents">${h+h+h}</span>`)});
mq.classList.add('on');
mqb.addEventListener('click',()=>{const p=mq.classList.toggle('pause');mqb.textContent=p?'Reanudar la cinta':'Pausar la cinta';mqb.setAttribute('aria-pressed',p)});
mq.addEventListener('focusin',()=>mq.classList.add('pause'));
}

/* franja oscura con foco */
const dk=$('#grupo');
dk.addEventListener('pointermove',e=>{const r=dk.getBoundingClientRect(),x=e.clientX-r.left;dk.style.setProperty('--mx',x+'px');dk.style.setProperty('--my',(e.clientY-r.top)+'px');dk.style.setProperty('--sc',`var(--${Z[Math.min(3,Math.floor(x/r.width*4))].k})`)});

/* formulario */
const fm=$('#fm'),fa=$('#f-area'),fto=$('#f-to'),fok=$('#f-ok'),fsb=$('.snd',fm),t0f=Date.now();
function upF(){const z=+fa.value;fm.style.setProperty('--c',z>=0?`var(--${Z[z].k})`:'var(--ink)');fm.style.setProperty('--ct',z===0?'#0e1116':z<0?'#fff':'#fff');fto.textContent=z>=0?Z[z].n:'nuestro equipo'}
fa.addEventListener('change',upF);upF();
const say=(cls,msg)=>{fok.className=cls;fok.textContent=msg};
fm.addEventListener('submit',async e=>{
e.preventDefault();
const nom=$('#f-nom').value.trim(),mail=$('#f-mail').value.trim();
if(!nom){say('bad','Falta tu nombre.');$('#f-nom').focus();return}
if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)){say('bad','Revisa tu correo: parece incompleto.');$('#f-mail').focus();return}
const data={nombre:nom,empresa:$('#f-emp').value.trim(),area:fa.value,correo:mail,mensaje:$('#f-msg').value.trim(),web:$('#f-web').value,t:Date.now()-t0f};
fsb.disabled=true;say('','Enviando…');
try{
const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),15000);
const r=await fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:ctl.signal});
clearTimeout(tm);
const j=await r.json().catch(()=>({}));
if(r.ok&&j.ok){say('good',`Gracias, ${nom}. Recibimos tu mensaje y ${fto.textContent} te escribirá a ${mail}.`);fm.reset();upF()}
else say('bad',j.error||'No pudimos enviar tu mensaje. Inténtalo de nuevo o escríbenos a info@duocapital.cl.');
}catch(_){say('bad','No pudimos conectar para enviar tu mensaje. Inténtalo de nuevo o escríbenos a info@duocapital.cl.')}
finally{fsb.disabled=false}
});
})();
