/* Álgebra Linear e Aplicações · motor comum dos slides interativos
   ---------------------------------------------------------------
   Cada baralho (slides/<nome>/index.html) tem os diapositivos em <main id="stage">, carrega este ficheiro
   e depois um <script> com os seus widgets (W.<nome>), as suas perguntas (MCQS, BANCOS) e a chamada start().
   Um <section class="slide"> usa um widget através de data-w="<nome>". */
'use strict';
window.MathJax={
  tex:{inlineMath:[['\\(','\\)']],displayMath:[['\\[','\\]']],packages:{'[+]':['html']},
    macros:{' ':'\\;',R:'\\mathbb{R}',N:'\\mathbb{N}',Id:'\\mathrm{I}',tr:'\\operatorname{tr}',nul:'\\operatorname{nul}',car:'\\operatorname{car}',
      nn:'\\class{cn}{n}',mm:'\\class{cm}{m}',lin:'\\operatorname{lin}',col:'\\operatorname{col}',adj:'\\operatorname{adj}',CS:'\\mathrm{C.S.}',im:'\\operatorname{Im}',
      norm:['\\lVert #1\\rVert',1],ip:['\\langle #1,#2\\rangle',2],vv:['\\class{kv}{v_{#1}}',1],ww:['\\class{kw}{w_{#1}}',1],
      vd:['\\class{gr}{#1}',1],az:['\\class{bl}{#1}',1],rx:['\\class{kw}{#1}',1],
      vn:['\\class{cn}{#1}',1],vm:['\\class{cm}{#1}',1],pv:['\\class{kp}{#1}',1],op:['\\class{op}{#1}',1]}},
  svg:{fontCache:'global'},
  options:{enableMenu:false},
  startup:{typeset:true,pageReady:function(){return MathJax.startup.defaultPageReady().then(function(){document.documentElement.classList.add('mj-ok');var l=document.getElementById('loading');if(l)l.classList.add('off')})}}
};

/* ---------- temas da unidade curricular (ordem da matéria) ---------- */
const TEMAS=[
  ['sistemas-equacoes-lineares','Sistemas de equações lineares'],
  ['matrizes','Matrizes'],
  ['determinantes','Determinantes'],
  ['espacos-lineares','Espaços lineares'],
  ['transformacoes-lineares','Transformações lineares'],
  ['valores-vetores-proprios','Valores e vetores próprios'],
  ['produto-interno-ortogonalidade','Produto interno e ortogonalidade'],
  ['matrizes-simetricas-formas-quadraticas','Matrizes simétricas e formas quadráticas']];
const TEMA=+document.body.dataset.tema||0;
if(TEMA)document.body.style.setProperty('--tema','"'+TEMA+'."');
/* endereços relativos ao baralho; nas cópias isoladas, data-site aponta para o site publicado */
const SITE=document.body.dataset.site||'../../';
const urlTema=(n,id)=>SITE+'slides/'+TEMAS[n-1][0]+'/index.html'+(id?'#'+id:'');

/* ---------- barras, índice e diapositivo final (iguais em todos os baralhos) ---------- */
(function(){
  const ic=d=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>';
  const casa=ic('M3 11l9-8 9 8M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5M10 21v-6h4v6');
  document.body.insertAdjacentHTML('afterbegin',
    '<header class="topbar"><div class="tb-in"><a class="brand" href="'+SITE+'index.html" title="Página inicial">Álgebra Linear e Aplicações <i>·</i> 2026/2027</a><span class="sec" id="secLbl"></span><span class="ttl" id="ttlLbl"></span></div><div class="prog"><i id="progBar"></i></div></header>');
  document.body.insertAdjacentHTML('beforeend',
    '<nav class="bottombar" aria-label="Navegação"><div class="bb-in">'
    +'<button class="nbtn round" id="bPrev" aria-label="Anterior">'+ic('M15 18l-6-6 6-6')+'</button><span class="counter" id="counter"></span><button class="nbtn round" id="bNext" aria-label="Seguinte">'+ic('M9 18l6-6-6-6')+'</button><span class="sp"></span>'
    +'<a class="nbtn" href="'+SITE+'index.html" aria-label="Página inicial">'+casa+'<span class="lb">Página inicial</span></a>'
    +'<button class="nbtn" id="bIdx" aria-label="Índice">'+ic('M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01')+'<span class="lb">Índice</span></button>'
    +'<button class="nbtn" id="bStudy" aria-pressed="false" aria-label="Modo estudo: mostrar todos os passos">'+ic('M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2zM22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z')+'<span class="lb">Modo estudo</span></button>'
    +'<button class="nbtn" id="bFs" aria-label="Ecrã inteiro">'+ic('M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3')+'<span class="lb">Ecrã inteiro</span></button></div></nav>'
    +'<div class="idx" id="idx" hidden><div class="idx-in" role="dialog" aria-label="Índice"><div class="idx-cab"><div class="idx-top"><h3>Índice</h3><a class="btn" href="'+SITE+'index.html">'+casa+'Página inicial</a><button class="btn" id="idxClose">Fechar</button></div>'
    +'<div class="temas" aria-label="Temas">'+TEMAS.map((t,i)=>i+1===TEMA?'<span aria-current="page" title="'+t[1]+'">Tema '+(i+1)+'</span>':'<a href="'+urlTema(i+1)+'" title="'+t[1]+'">Tema '+(i+1)+'</a>').join('')+'</div></div>'
    +'<div id="idxList"></div></div></div><div class="toast" id="toast"></div>');
  if(TEMA){
    const cartao=(n,rot,cor)=>'<a class="card linkcard" style="--c:var(--'+cor+')" href="'+urlTema(n)+'"><p class="kicker">'+rot+'</p><h3>Tema '+n+' · '+TEMAS[n-1][1]+'</h3></a>';
    document.getElementById('stage').insertAdjacentHTML('beforeend',
      '<section class="slide" data-id="continuar" data-title="E a seguir?" data-sec="Explorar em casa"><div class="wrap"><h2>E a seguir?</h2><p class="lead">Fim do Tema '+TEMA+', '+TEMAS[TEMA-1][1]+'.</p>'
      +'<div class="cols3 seguir">'+(TEMA<TEMAS.length?cartao(TEMA+1,'Tema seguinte','teal'):'')+(TEMA>1?cartao(TEMA-1,'Tema anterior','blue'):'')
      +'<a class="card linkcard" style="--c:var(--accent)" href="'+SITE+'index.html"><p class="kicker">Página inicial</p><h3>Todos os temas</h3></a></div>'
      +'<div class="box nota"><span class="k">Antes de avançar</span>Volte a <a data-go="flashcards" href="#flashcards">baralhar os flashcards</a>, reveja o <a data-go="resumo" href="#resumo">resumo</a> e tente os exercícios de <a data-go="para-casa" href="#para-casa">Para casa</a> sem olhar para as respostas.</div></div></section>')}
})();

/* ---------- utilitários ---------- */
const $=(s,r)=>(r||document).querySelector(s);
const $$=(s,r)=>Array.from((r||document).querySelectorAll(s));
const NS='http://www.w3.org/2000/svg';
function S(tag,at,par){const e=document.createElementNS(NS,tag);if(at)for(const k in at)e.setAttribute(k,at[k]);if(par)par.appendChild(e);return e}
function T(par,x,y,txt,cls,extra){const t=S('text',Object.assign({x:x,y:y},cls?{class:cls}:{},extra||{}),par);t.textContent=txt;return t}
const rnd=n=>Math.floor(Math.random()*n), pick=a=>a[rnd(a.length)];
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}return null}
const AH='M0 0 L-11 -6 L-11 6Z';
function arrowAt(el,x,y,deg){el.setAttribute('transform','translate('+x.toFixed(1)+' '+y.toFixed(1)+') rotate('+deg.toFixed(1)+')')}

/* ---------- MathJax ---------- */
let mjQ=Promise.resolve();
function mjReady(){return new Promise(res=>{let n=0;(function poll(){const M=window.MathJax;if(M&&M.startup&&M.startup.promise&&M.typesetPromise){M.startup.promise.then(res,res)}else if(n++<500)setTimeout(poll,50);else res()})()})}
/* o visto ✓ fica na mesma linha da igualdade que confirma */
function juntarVisto(root){$$('mjx-container:not([display="true"])',root).forEach(m=>{const n=m.nextSibling;if(!n||n.nodeType!==3||m.parentElement.classList.contains('nw'))return;const r=/^\s*✓/.exec(n.data);if(!r)return;
  n.data=n.data.slice(r[0].length);const s=document.createElement('span');s.className='nw';m.replaceWith(s);s.append(m,' ✓')})}
/* fórmulas mais largas do que o espaço (telemóvel): encolhem até 70 %; se ainda assim não couberem, deslizam dentro da caixa */
function encolher(m,pw){const sv=m.firstElementChild;if(m._fs===undefined)m._fs=m.style.fontSize;m.style.fontSize=m._fs;if(!sv||!(pw>0))return false;
  const w=sv.getBoundingClientRect().width;if(w<=pw+1)return false;const r=pw/w;if(r<.7)return true;
  m.style.fontSize=(.985*r*parseFloat(getComputedStyle(m).fontSize)/parseFloat(getComputedStyle(m.parentElement).fontSize)).toFixed(3)+'em';return false}
function fixWide(root){juntarVisto(root);
  $$('mjx-container',root).forEach(m=>{if(m.getAttribute('display')==='true'){m.classList.remove('wide');m.classList.toggle('wide',encolher(m,m.clientWidth));return}
    let p=m.parentElement;while(p&&getComputedStyle(p).display==='inline')p=p.parentElement;if(!p)return;const c=getComputedStyle(p);
    m.classList.remove('wide');m.classList.toggle('wide',encolher(m,p.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight)))});
  $$('.cad>span',root).forEach(e=>{e.classList.remove('larga');e.classList.toggle('larga',e.scrollWidth>e.clientWidth+1)});
  /* grupos sem quebra que não cabem na linha: deixam de estar presos */
  $$('.nw',root).forEach(n=>{n.style.whiteSpace='';let p=n.parentElement;while(p&&getComputedStyle(p).display==='inline')p=p.parentElement;if(p&&p.clientWidth&&n.getBoundingClientRect().right>p.getBoundingClientRect().right+1)n.style.whiteSpace='normal'})}
function typeset(els){mjQ=mjQ.then(mjReady).then(()=>{if(window.MathJax&&MathJax.typesetPromise)return MathJax.typesetPromise(els)}).then(()=>{(els||[document]).forEach(e=>fixWide(e))}).catch(e=>console.warn('MathJax',e));return mjQ}
/* a pontuação a seguir a uma fórmula não pode passar sozinha para a linha seguinte */
const PONT=/(^|[^\\])(\\\((?:[^\\]|\\[^)])*\\\)[.,;:?!)»]+)/g;
const colaP=h=>h.replace(PONT,'$1<span class="nw">$2</span>');
function colaDOM(raiz){const w=document.createTreeWalker(raiz,NodeFilter.SHOW_TEXT),L=[];while(w.nextNode()){const n=w.currentNode;if(n.nodeValue.includes('\\)')&&!/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)&&!n.parentNode.classList.contains('nw'))L.push(n)}
  L.forEach(n=>{const v=n.nodeValue;let k=0,f=null;v.replace(PONT,(m,a,b,p)=>{f=f||document.createDocumentFragment();f.append(v.slice(k,p+a.length));const e=document.createElement('span');e.className='nw';e.textContent=b;f.append(e);k=p+m.length});if(f){f.append(v.slice(k));n.replaceWith(f)}})}
function setTeX(el,html){html=colaP(html);try{if(window.MathJax&&MathJax.typesetClear)MathJax.typesetClear([el])}catch(e){}el.innerHTML=html;return typeset([el])}

/* ---------- números ---------- */
function fx(x,d){if(d==null)d=4;if(!isFinite(x))return '—';if(Math.abs(x)<0.5*Math.pow(10,-d))x=0;return x.toFixed(d).replace('-','−').replace('.',',')}

/* ---------- aritmética exata (racionais) ---------- */
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){const t=a%b;a=b;b=t}return a}
function lcm(a,b){return a/gcd(a,b)*b}
function Q(n,d){if(d===undefined)d=1;if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;return{n:n/g,d:d/g}}
const qadd=(a,b)=>Q(a.n*b.d+b.n*a.d,a.d*b.d), qsub=(a,b)=>Q(a.n*b.d-b.n*a.d,a.d*b.d);
const qmul=(a,b)=>Q(a.n*b.n,a.d*b.d), qdiv=(a,b)=>Q(a.n*b.d,a.d*b.n);

/* ---------- motor dos diapositivos ---------- */
const slides=$$('.slide'), W={};
const stage=$('#stage'), secLbl=$('#secLbl'), ttlLbl=$('#ttlLbl'), counter=$('#counter'), progBar=$('#progBar');
let cur=-1, study=false;
{const v=store('ala-study');study=v===null?window.innerWidth<760:v==='1'}
function setStudy(v){study=v;document.body.classList.toggle('study',v);$('#bStudy').setAttribute('aria-pressed',String(v));store('ala-study',v?'1':'0')}
const steps=s=>$$('.step',s);
/* em ecrãs baixos, reduz um pouco a letra quando o diapositivo quase cabe; se faltar muito, fica com deslocamento vertical */
function ajustar(s){s.style.fontSize='';if(window.innerWidth<900)return;const H=s.clientHeight,falta=()=>s.scrollHeight-H;
  if(!H||falta()<=2||falta()>.25*H)return;const f=parseFloat(getComputedStyle(s).fontSize);
  for(const k of [.97,.94,.91,.88,.85,.82]){const px=f*k;if(px<13.5)break;s.style.fontSize=px.toFixed(2)+'px';if(falta()<=2)return}
  s.style.fontSize=''}
function restartDraw(s){$$('.draw',s).forEach(p=>{p.classList.remove('run');void p.getBoundingClientRect();p.classList.add('run')})}
function go(n,mode){n=clamp(n,0,slides.length-1);if(n===cur)return;
  const old=slides[cur];if(old){old.classList.remove('active');if(old._leave)old._leave()}
  slides.forEach((s,i)=>s.classList.toggle('past',i<n));
  const s=slides[n];cur=n;steps(s).forEach(e=>e.classList.toggle('on',mode==='end'));
  ajustar(s);s.classList.add('active');s.scrollTop=0;restartDraw(s);
  secLbl.textContent=rotSec(s.dataset.sec||'');ttlLbl.textContent=s.dataset.title||'';
  counter.textContent=(n+1)+' / '+slides.length;progBar.style.width=(100*(n+1)/slides.length)+'%';
  const id=s.dataset.id;if(location.hash.slice(1)!==id){try{history.replaceState(null,'','#'+id)}catch(e){try{location.hash=id}catch(_){}}}
  if(s._enter)s._enter();
  $$('#idxList li').forEach(li=>li.classList.toggle('cur',+li.dataset.i===n));
}
function next(){const s=slides[cur];if(!study){const h=steps(s).find(e=>!e.classList.contains('on'));if(h){h.classList.add('on');try{h.scrollIntoView({block:'nearest',behavior:RM?'auto':'smooth'})}catch(e){}return}}go(cur+1,'start')}
function prev(){const s=slides[cur];if(!study){const on=steps(s).filter(e=>e.classList.contains('on'));if(on.length){on[on.length-1].classList.remove('on');return}}go(cur-1,'end')}
const idxOf=id=>slides.findIndex(s=>s.dataset.id===id);

/* diapositivos de secção: lista dos diapositivos de cada secção e trilho das secções */
function buildSecs(){const secs=slides.filter(s=>s.classList.contains('secao'));
  secs.forEach((s,k)=>{const i0=slides.indexOf(s);let h='';
    for(let i=i0+1;i<slides.length&&!slides[i].classList.contains('secao');i++){const t=slides[i],tt=t.dataset.title||'';
      const tg=/^(Exercício (aleatório|interativo)|Perguntas rápidas)/.test(tt)?'<i class="tg">exercício</i>':'';
      h+='<li data-go="'+t.dataset.id+'"><span>'+(i+1)+'</span><b>'+tt+'</b>'+tg+'</li>'}
    const nu=$('.sec-num',s),kk=$('.kicker',s);if(nu)nu.textContent=numSec(k);if(kk)kk.textContent='Tema '+TEMA+' · Secção '+(k+1)+' de '+secs.length;
    const l=$('[data-out=seclist]',s);if(l)l.innerHTML=h;
    const tr=$('[data-out=sectrack]',s);if(tr)tr.innerHTML='<span class="tiny muted" style="margin-right:.3em">Secções</span>'+secs.map((x,j)=>'<button data-go="'+x.dataset.id+'" title="'+x.dataset.title+'"'+(j===k?' aria-current="true"':'')+'>'+numSec(j)+'</button>').join('')})}
/* numeração das secções: tema.secção */
const numSec=k=>(TEMA?TEMA+'.':'')+(k+1);
const secoes=slides.filter(s=>s.classList.contains('secao')).map(s=>s.dataset.sec);
const rotSec=x=>{const k=secoes.indexOf(x);return k<0?(TEMA?'Tema '+TEMA:''):numSec(k)+' '+x};

/* índice */
const idx=$('#idx');
function buildIdx(){let h='',sec=null;slides.forEach((s,i)=>{const sc=s.dataset.sec||'Início';if(sc!==sec){if(sec!==null)h+='</ol>';h+='<h4>'+(secoes.includes(sc)?rotSec(sc):sc)+'</h4><ol>';sec=sc}h+='<li data-i="'+i+'"><button data-i="'+i+'"><span>'+(i+1)+'</span>'+s.dataset.title+'</button></li>'});$('#idxList').innerHTML=h+'</ol>'}
function openIdx(){idx.hidden=false;const c=$('#idxList li.cur button');if(c)c.focus()}
function closeIdx(){idx.hidden=true}
$('#idxList').addEventListener('click',e=>{const b=e.target.closest('button[data-i]');if(b){go(+b.dataset.i,'start');closeIdx()}});
idx.addEventListener('click',e=>{if(e.target===idx)closeIdx()});
$('#idxClose').addEventListener('click',closeIdx);

/* toast e ecrã inteiro */
let toastT=0;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2200)}
function fullscreen(){const d=document,el=d.documentElement;try{if(d.fullscreenElement){d.exitFullscreen().catch(()=>{})}else if(el.requestFullscreen){el.requestFullscreen().catch(()=>toast('O ecrã inteiro não está disponível aqui.'))}else toast('O ecrã inteiro não está disponível aqui.')}catch(e){toast('O ecrã inteiro não está disponível aqui.')}}

/* botões e teclado */
$('#bPrev').addEventListener('click',prev);$('#bNext').addEventListener('click',next);
$('#bIdx').addEventListener('click',()=>idx.hidden?openIdx():closeIdx());
$('#bStudy').addEventListener('click',()=>{setStudy(!study);toast(study?'Modo estudo: todos os passos visíveis.':'Modo aula: os passos aparecem um a um.')});
$('#bFs').addEventListener('click',fullscreen);
document.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&e.detail>0)b.blur();const g=e.target.closest('[data-go]');if(g){e.preventDefault();const i=idxOf(g.dataset.go);if(i>=0)go(i,'start')}});
/* teclado e apontadores de apresentação (que costumam enviar PageDown/PageUp ou ↓/↑, por vezes F5/Esc) */
const NEXTK=['ArrowRight','ArrowDown','PageDown'],PREVK=['ArrowLeft','ArrowUp','PageUp'];
document.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey)return;
  const k=e.key,tg=e.target;
  if(tg.closest&&tg.closest('input,textarea,select')){if(k==='Escape'){tg.blur();return}
    if(k==='PageDown'||k==='PageUp'||k==='ArrowDown'||k==='ArrowUp'){tg.blur()}else return}
  if(!idx.hidden){if(k==='Escape'||k==='i'||k==='I'){closeIdx();e.preventDefault()}return}
  const onBtn=tg.closest&&tg.closest('button');
  if(NEXTK.includes(k)||(k===' '&&!e.shiftKey&&!onBtn)){e.preventDefault();next()}
  else if(PREVK.includes(k)||(k===' '&&e.shiftKey&&!onBtn)){e.preventDefault();prev()}
  else if(k==='Home'){e.preventDefault();go(0,'start')}else if(k==='End'){e.preventDefault();go(slides.length-1,'start')}
  else if(k==='F5'){e.preventDefault();if(!document.fullscreenElement)fullscreen()}
  else if(k==='f'||k==='F'){fullscreen()}else if(k==='e'||k==='E'){$('#bStudy').click()}else if(k==='i'||k==='I'){openIdx()}
});
/* gestos */
let tx=null,ty=null;
stage.addEventListener('touchstart',e=>{const t=e.target;if(e.touches.length!==1||t.closest('input,button,canvas,.nosw,.seg,.opts')){tx=null;return}const mj=t.closest('mjx-container');if(mj&&mj.scrollWidth>mj.clientWidth+2){tx=null;return}tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
stage.addEventListener('touchend',e=>{if(tx===null)return;const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;tx=null;if(Math.abs(dx)>60&&Math.abs(dx)>1.6*Math.abs(dy)){dx<0?next():prev()}},{passive:true});
window.addEventListener('hashchange',()=>{const i=idxOf(location.hash.slice(1));if(i>=0)go(i,'start')});

/* segmentos que alternam pilhas (genérico) */
function bindSegs(){$$('.seg[data-stack]').forEach(seg=>{const name=seg.dataset.stack,slide=seg.closest('.slide'),bs=$$('button',seg);
  const set=i=>{bs.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));$$('[data-stackof="'+name+'"]',slide).forEach(st=>Array.from(st.children).forEach((c,j)=>c.classList.toggle('on',i===j)));seg.dispatchEvent(new CustomEvent('segchange',{detail:i}))};
  bs.forEach((b,i)=>b.addEventListener('click',()=>set(i)));set(0)})}

/* passos dos exercícios aleatórios */
function stepper(box,bN,bA){let k=0;
  function upd(scroll){const xs=$$('.xstep',box);xs.forEach((x,i)=>{x.classList.toggle('on',i<k);x.classList.toggle('last',i===k-1&&!x.classList.contains('fin'))});const done=k>=xs.length;bN.disabled=done;bA.disabled=done;
    if(scroll&&k>0){const l=xs[Math.min(k,xs.length)-1];try{l.scrollIntoView({block:'nearest',behavior:RM?'auto':'smooth'})}catch(e){}}}
  bN.addEventListener('click',()=>{k++;upd(true)});bA.addEventListener('click',()=>{k=999;upd(true)});
  return{set(html){k=0;const p=setTeX(box,html);upd(false);return p.then(()=>upd(false))}}}
/* linhas umas por baixo das outras, com folga entre elas (para fórmulas altas, como matrizes e frações) */
const folga=L=>L.map(x=>'<div class="folga">'+x+'</div>').join('');
const XS=(k,body,fin)=>'<div class="xstep'+(fin?' fin':'')+'"><span class="xs-k">'+k+'</span>'+body+'</div>';



/* ======================================================================
   ALA · utilitários de álgebra linear
   ====================================================================== */
const toQ=x=>typeof x==='object'?x:Q(x);
const qn=a=>Q(-a.n,a.d), qz=a=>a.n===0, qeq=(a,b)=>a.n===b.n&&a.d===b.d, qv=a=>a.n/a.d;
function qT(a){a=toQ(a);if(a.d===1)return String(a.n);return(a.n<0?'-':'')+'\\frac{'+Math.abs(a.n)+'}{'+a.d+'}'}
const matT=M=>'\\begin{bmatrix}'+M.map(r=>r.map(qT).join('&')).join('\\\\')+'\\end{bmatrix}';
const vecT=v=>'('+v.map(qT).join(',')+')';
const colT=v=>'\\begin{bmatrix}'+v.map(qT).join('\\\\')+'\\end{bmatrix}';
const VARS=['x','y','z'];
/* matrizes inteiras */
const imul=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,x,k)=>s+x*B[k][j],0)));
const imv=(A,v)=>A.map(r=>r.reduce((s,x,k)=>s+x*v[k],0));
function idet(A){const n=A.length;if(n===2)return A[0][0]*A[1][1]-A[0][1]*A[1][0];
  return A[0][0]*(A[1][1]*A[2][2]-A[1][2]*A[2][1])-A[0][1]*(A[1][0]*A[2][2]-A[1][2]*A[2][0])+A[0][2]*(A[1][0]*A[2][1]-A[1][1]*A[2][0])}
function iinvU(A){/* inversa de matriz inteira com det = ±1 */const n=A.length,d=idet(A);
  if(n===2)return[[A[1][1]*d,-A[0][1]*d],[-A[1][0]*d,A[0][0]*d]];
  const C=(i,j)=>{const r=[0,1,2].filter(x=>x!==i),c=[0,1,2].filter(x=>x!==j);return((i+j)%2?-1:1)*(A[r[0]][c[0]]*A[r[1]][c[1]]-A[r[0]][c[1]]*A[r[1]][c[0]])};
  return[0,1,2].map(i=>[0,1,2].map(j=>C(j,i)*d))}
function randUni(n,nops){let P=[...Array(n)].map((_,i)=>[...Array(n)].map((_,j)=>i===j?1:0));
  for(let t=0;t<nops;t++){const i=rnd(n);let j=rnd(n-1);if(j>=i)j++;const k=pick([1,-1,1,-1,2,-2]);P=P.map((r,a)=>a===i?r.map((x,b)=>x+k*P[j][b]):r)}
  if(Math.random()<.4){const i=rnd(n);let j=rnd(n-1);if(j>=i)j++;const t=P[i];P[i]=P[j];P[j]=t}
  return P}
const maxAbs=A=>Math.max(...A.flat().map(Math.abs));
const isDiag=A=>A.every((r,i)=>r.every((x,j)=>i===j||x===0));
/* polinómios (coeficientes inteiros, do maior grau para o menor) */
function polyT(c,v){v=v||'\\lambda';const n=c.length-1;let s='';
  c.forEach((a,i)=>{const e=n-i;if(a===0)return;const ab=Math.abs(a);let t=(e===0?String(ab):(ab===1?'':ab)+v+(e>1?'^'+e:''));
    s+=(a<0?(s?'-':'-'):(s?'+':''))+t});return s||'0'}
const lamT=r=>'\\lambda'+(r===0?'':(r>0?'-'+r:'+'+(-r)));
function linT(c,diag){/* entrada de A-λI */if(!diag)return String(c);return c===0?'-\\lambda':c+'-\\lambda'}
const parT=t=>/^-?\d+$/.test(t)&&!t.startsWith('-')?t:'('+t+')';
/* eliminação de Gauss (racional) com registo das operações */
function opT(i,s,f,r){/* s·L_i - f·L_r */const fn=qv(f);let t=(s===1?'':s)+'L_'+(i+1);const af=f.n<0?qn(f):f;
  const co=qeq(af,Q(1))?'':(af.d===1?String(af.n):'\\tfrac{'+af.n+'}{'+af.d+'}');return t+(fn>0?'-':'+')+co+'L_'+(r+1)}
function scT(k,pv){const iv=qdiv(Q(1),pv);return(qeq(iv,Q(-1))?'-':qT(iv).replace('\\frac','\\tfrac'))+'L_'+(k+1)}
function nullSol(R,piv,n){const vars=VARS.slice(0,n),free=[...Array(n).keys()].filter(j=>piv.indexOf(j)<0);
  const eqs=piv.map((c,k)=>{let s='';free.forEach(f=>{const a=qn(R[k][f]);if(qz(a))return;const ab=a.n<0?qn(a):a;const co=qeq(ab,Q(1))?'':qT(ab);s+=(a.n<0?'-':(s?'+':''))+co+vars[f]});return vars[c]+'='+(s||'0')});
  const basis=free.map(f=>{const b=[...Array(n)].map(()=>Q(0));b[f]=Q(1);piv.forEach((c,k)=>{b[c]=qn(R[k][f])});return b});
  const ib=basis.map(b=>{const L=b.reduce((l,x)=>lcm(l,x.d),1);return b.map(x=>x.n*(L/x.d))});
  const scaled=basis.map((b,i)=>b.some(x=>x.d!==1));
  return{free:free,eqs:eqs,basis:basis,ib:ib,scaled:scaled,vars:vars}}
function eigStep(A,lam,n,noMg){/* devolve HTML do passo E_λ */const B=A.map((r,i)=>r.map((x,j)=>i===j?x-lam:x));const g=elim(B.map(r=>r.concat(0)),{cols:n,jordan:true}),s=nullSol(g.R,g.piv,n);
  let h=folga(['\\('+mI(lam)+'='+matT(B)+'\\). Resolver \\('+mIv(lam)+'=\\mathbf 0\\):'])+cadH(g.ch,1,g.piv);
  if(s.free.length===n)h+='Todas as variáveis são livres: \\(E_{'+lam+'}=\\R^'+n+'\\).';
  else{h+='\\('+s.eqs.join(',\\ ')+'\\)'+(s.free.length?', com '+s.free.map(f=>'\\('+s.vars[f]+'\\)').join(' e ')+(s.free.length>1?' livres':' livre'):'')+'. ';
    h+='\\(('+s.vars.join(',')+')='+s.free.map((f,i)=>s.vars[f]+vecT(s.basis[i])).join('+')+'\\)';
    if(s.scaled.some(x=>x))h+=' (multiplicando para evitar frações: '+s.ib.map((b,i)=>i<s.ib.length-1?'\\('+vecT(b)+'\\)':'<span class="nw">\\('+vecT(b)+'\\)).</span>').join(', ');else h+='.'}
  h+='<br>\\(E_{'+lam+'}=L(\\{'+s.ib.map(vecT).join(',')+'\\})\\)'+(noMg?'.':', \\(m_g('+lam+')='+s.ib.length+'\\).');
  return{html:h,basis:s.ib,mg:s.ib.length}}
const mIv=l=>l===0?'Av':'('+mI(l)+')v';
const mI=l=>l===0?'A':l===1?'A-\\Id':l===-1?'A+\\Id':l<0?'A+'+(-l)+'\\Id':'A-'+l+'\\Id';
/* valores próprios numéricos 2×2 */
function eig2(m){const a=m[0],b=m[1],c=m[2],d=m[3],t=a+d,D=a*d-b*c,dis=t*t-4*D;
  if(dis<-1e-9)return{none:true,t:t,D:D};const s=Math.sqrt(Math.max(0,dis)),l1=(t+s)/2,l2=(t-s)/2;
  const vec=l=>{if(Math.abs(b)>1e-9)return[b,l-a];if(Math.abs(c)>1e-9)return[l-d,c];return null};
  if(Math.abs(b)<1e-9&&Math.abs(c)<1e-9){if(Math.abs(a-d)<1e-9)return{all:true,l:[a],t:t,D:D};return{l:[a,d],v:[[1,0],[0,1]],t:t,D:D}}
  if(s<1e-9)return{l:[l1],v:[vec(l1)],dbl:true,t:t,D:D};
  return{l:[l1,l2],v:[vec(l1),vec(l2)],t:t,D:D}}

/* ======================================================================
   Plano cartesiano em SVG
   ====================================================================== */
let clipN=0;
function Plane(svg,R){const U=200/R,X=x=>200+U*x,Y=y=>200-U*y,id='cl'+(clipN++);
  S('defs',{},svg).innerHTML='<clipPath id="'+id+'"><rect x="0" y="0" width="400" height="400" rx="12"/></clipPath>';
  const root=S('g',{'clip-path':'url(#'+id+')'},svg);const base=S('g',{},root),dyn=S('g',{},root),top=S('g',{},svg);
  for(let k=-Math.ceil(R);k<=Math.ceil(R);k++){S('line',{x1:X(k),y1:0,x2:X(k),y2:400,class:'g0'},base);S('line',{x1:0,y1:Y(k),x2:400,y2:Y(k),class:'g0'},base)}
  S('line',{x1:0,y1:200,x2:400,y2:200,class:'ax0'},base);S('line',{x1:200,y1:0,x2:200,y2:400,class:'ax0'},base);
  const P={U:U,X:X,Y:Y,R:R,dyn:dyn,top:top,base:base,svg:svg,
    clear(){dyn.innerHTML='';top.innerHTML=''},
    seg(p,q,cls,st,par){return S('line',{x1:X(p[0]).toFixed(1),y1:Y(p[1]).toFixed(1),x2:X(q[0]).toFixed(1),y2:Y(q[1]).toFixed(1),class:cls||'',style:st||''},par||dyn)},
    poly(pts,cls,st,par){return S('polygon',{points:pts.map(p=>X(p[0]).toFixed(1)+','+Y(p[1]).toFixed(1)).join(' '),class:cls||'',style:st||''},par||dyn)},
    path(pts,cls,st,par){return S('polyline',{points:pts.map(p=>X(p[0]).toFixed(1)+','+Y(p[1]).toFixed(1)).join(' '),class:cls||'',style:st||'',fill:'none'},par||dyn)},
    arrow(v,col,w,label,par,lcls){par=par||dyn;const L=Math.hypot(v[0],v[1])*U;if(L<1)return;const x=X(v[0]),y=Y(v[1]);const ang=Math.atan2(y-200,x-200)*180/Math.PI;
      const sh=Math.max(0,L-9);const ex=200+(x-200)*sh/L,ey=200+(y-200)*sh/L;
      S('line',{x1:200,y1:200,x2:ex.toFixed(1),y2:ey.toFixed(1),style:'stroke:'+col+';stroke-width:'+(w||3)+';stroke-linecap:round'},par);
      const h=S('path',{d:AH,style:'fill:'+col},par);arrowAt(h,x,y,ang);
      if(label){const ox=(x-200)/L,oy=(y-200)/L;T(par,x+ox*14-6,y+oy*14+5,label,'m',{style:'fill:'+col})}},
    grid(M,cls,n,par,noAx){n=n||Math.ceil(R)+2;const m=(p)=>[M[0]*p[0]+M[1]*p[1],M[2]*p[0]+M[3]*p[1]];
      for(let k=-n;k<=n;k++){const c=k===0&&!noAx?'gax':(cls||'g1');P.seg(m([k,-n]),m([k,n]),c,'',par);P.seg(m([-n,k]),m([n,k]),c,'',par)}},
    eigLine(d,cls,label,par){const L=Math.hypot(d[0],d[1]);const u=[d[0]/L,d[1]/L];P.seg([-3*R*u[0],-3*R*u[1]],[3*R*u[0],3*R*u[1]],'eig '+cls,'',par);
      if(label){let lx=u[0]*R*.86,ly=u[1]*R*.86;if(ly<-R*.8){lx=-lx;ly=-ly}T(par||dyn,X(lx)+6,Y(ly)-6,label,'m',{style:'fill:'+(cls==='eA'?'var(--green)':'var(--purple)')})}},
    toWorld(e){const m=svg.getScreenCTM();if(!m)return[0,0];const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const q=p.matrixTransform(m.inverse());return[(q.x-200)/U,(200-q.y)/U]}};
  return P}
const lerpM=(A,B,t)=>A.map((a,i)=>a+(B[i]-a)*t);
const mulM=(A,B)=>[A[0]*B[0]+A[1]*B[2],A[0]*B[1]+A[1]*B[3],A[2]*B[0]+A[3]*B[2],A[2]*B[1]+A[3]*B[3]];
const apM=(M,v)=>[M[0]*v[0]+M[1]*v[1],M[2]*v[0]+M[3]*v[1]];
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const f2=x=>fx(x,2);
const vtxt=v=>'('+f2(v[0])+'; '+f2(v[1])+')';
function animate(dur,step,done){let raf=0;const t0=performance.now();const D=RM?1:dur;const f=now=>{const u=Math.min(1,(now-t0)/D);step(u);if(u<1)raf=requestAnimationFrame(f);else{raf=0;done&&done()}};raf=requestAnimationFrame(f);return()=>cancelAnimationFrame(raf)}


/* ======================================================================
   Vetores racionais, raízes e projeções
   ====================================================================== */
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=rnd(i+1),x=a[i];a[i]=a[j];a[j]=x}return a};
/* vetores racionais exatos */
const qV=v=>v.map(toQ);
const dotQ=(u,v)=>u.reduce((s,x,i)=>qadd(s,qmul(toQ(x),toQ(v[i]))),Q(0));
const addV=(u,v)=>u.map((x,i)=>qadd(toQ(x),toQ(v[i])));
const subV=(u,v)=>u.map((x,i)=>qsub(toQ(x),toQ(v[i])));
const sclV=(k,v)=>v.map(x=>qmul(toQ(k),toQ(x)));
const zeroV=v=>v.every(x=>toQ(x).n===0);
const qabs=a=>a.n<0?qn(a):a;
/* vetor inteiro primitivo com a mesma direção e sentido (multiplicar por um número positivo) */
function primV(v){v=qV(v);const L=v.reduce((l,x)=>lcm(l,x.d),1);let w=v.map(x=>x.n*(L/x.d));const g=w.reduce((a,x)=>gcd(a,x),0)||1;return w.map(x=>x/g)}
function primFac(v){/* fator positivo k com k·v = primV(v) */v=qV(v);const p=primV(v);const i=v.findIndex(x=>x.n!==0);return i<0?Q(1):qdiv(Q(p[i]),v[i])}
/* raiz quadrada de um racional: TeX simplificado, a·√b/c */
function sqrtParts(n){let a=1,b=n;for(let k=2;k*k<=b;k++)while(b%(k*k)===0){b/=k*k;a*=k}return[a,b]}
function sqrtQ(q){q=toQ(q);if(q.n<0)return null;const[a1,b1]=sqrtParts(q.n*q.d);/* √(n/d)=√(nd)/d */const g=gcd(a1,q.d);return{a:a1/g,b:b1,c:q.d/g}}
function sqrtQT(q){const r=sqrtQ(q);if(!r)return'?';const num=(r.b===1?String(r.a):(r.a===1?'':r.a)+'\\sqrt{'+r.b+'}');return r.c===1?num:'\\frac{'+num+'}{'+r.c+'}'}
const sqrtQv=q=>Math.sqrt(qv(toQ(q)));
const isSq=q=>{const r=sqrtQ(q);return r&&r.b===1};
/* número decimal com vírgula (TeX) */
const dT=(x,d)=>fx(x,d==null?3:d).replace(/−/g,'-').replace(',','{,}');
/* ângulo entre vetores: exato quando possível */
function angInfo(uv,n2u,n2v){/* uv=⟨u,v⟩, n2u=‖u‖², n2v=‖v‖² (racionais) */const c2=qdiv(qmul(uv,uv),qmul(n2u,n2v)),s=Math.sign(qv(uv));
  const KN=[[Q(0),90,'\\frac{\\pi}{2}'],[Q(1,4),60,'\\frac{\\pi}{3}'],[Q(1,2),45,'\\frac{\\pi}{4}'],[Q(3,4),30,'\\frac{\\pi}{6}'],[Q(1),0,'0']];
  for(const[k,d,r]of KN)if(qeq(c2,k)){if(s>=0||d===90)return{deg:d,rad:r,exact:true};const D=180-d,R={60:'\\frac{2\\pi}{3}',45:'\\frac{3\\pi}{4}',30:'\\frac{5\\pi}{6}',0:'\\pi'}[d];return{deg:D,rad:R,exact:true}}
  const c=qv(uv)/Math.sqrt(qv(n2u)*qv(n2v));return{deg:Math.acos(Math.max(-1,Math.min(1,c)))*180/Math.PI,exact:false}}
/* fração ⟨u,v⟩/(‖u‖‖v‖) em TeX */
function cosT(uv,n2u,n2v){const p=qmul(n2u,n2v);const r=sqrtQ(p);const num=qT(uv);if(!r)return'?';
  const den=r.b===1?qT(qdiv(Q(r.a),Q(r.c))):sqrtQT(n2u)+'\\,'+sqrtQT(n2v);return'\\frac{'+num+'}{'+den+'}'}
const degT=a=>a.exact?a.deg+'^\\circ':'\\approx '+dT(a.deg,1)+'^\\circ';
/* coeficiente ⟨u,v⟩/‖v‖² e projeção */
const projV=(u,v)=>sclV(qdiv(dotQ(u,v),dotQ(v,v)),v);
/* Gram–Schmidt exato com registo (multiplica cada v' pelo fator positivo que o torna inteiro primitivo) */
function gramSchmidt(vs,noScale){const out=[],log=[];vs.forEach((v,k)=>{let w=qV(v);const terms=[];
  out.forEach(o=>{const c=qdiv(dotQ(v,o),dotQ(o,o));terms.push({o:o,c:c,dot:dotQ(v,o),n2:dotQ(o,o)});w=subV(w,sclV(c,o))});
  const raw=w;let sc=Q(1),ws=w;if(!zeroV(w)&&!noScale){sc=primFac(w);ws=primV(w).map(x=>Q(x))}
  log.push({v:qV(v),terms:terms,raw:raw,sc:sc,w:ws,zero:zeroV(w)});if(!zeroV(w))out.push(ws)});return{basis:out,log:log}}
/* TeX: P_{w}(v) = (⟨v,w⟩/‖w‖²) w */
const parQ=q=>{const t=qT(q);return t[0]==='-'?'\\left('+t+'\\right)':t};

/* ======================================================================
   Vista 3D em SVG (projeção simples, arrastar para rodar)
   ====================================================================== */
function View3D(svg,U,opt){opt=opt||{};let az=opt.az!=null?opt.az:-2.3,el=opt.el!=null?opt.el:.38,spin=!RM&&opt.spin!==false,drag=null,raf=0;const g=S('g',{},svg);const V={g:g,U:U,draw:()=>{}};
  V.pr=p=>{const ca=Math.cos(az),sa=Math.sin(az),x1=p[0]*ca-p[1]*sa,y1=p[0]*sa+p[1]*ca;return[200+U*x1,200-U*(y1*Math.sin(el)+p[2]*Math.cos(el))]};
  V.depth=p=>{const ca=Math.cos(az),sa=Math.sin(az);return -(p[0]*sa+p[1]*ca)*Math.cos(el)+p[2]*Math.sin(el)};
  V.clear=()=>{g.innerHTML=''};
  V.ln=(p,q,st,par)=>{const a=V.pr(p),b=V.pr(q);return S('line',{x1:a[0].toFixed(1),y1:a[1].toFixed(1),x2:b[0].toFixed(1),y2:b[1].toFixed(1),style:st},par||g)};
  V.poly=(ps,st,par)=>S('polygon',{points:ps.map(V.pr).map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' '),style:st},par||g);
  V.path=(ps,st,par)=>S('polyline',{points:ps.map(V.pr).map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' '),style:st,fill:'none'},par||g);
  V.txt=(p,t,col,dx,dy)=>{const q=V.pr(p);return T(g,q[0]+(dx||0),q[1]+(dy||0),t,'m',{style:'fill:'+col})};
  V.arr=(p,col,w,lab,from,dash)=>{from=from||[0,0,0];const a=V.pr(from),b=V.pr(p),dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy);if(L<2)return;const ux=dx/L,uy=dy/L,h=Math.min(11,L*.6);
    S('line',{x1:a[0].toFixed(1),y1:a[1].toFixed(1),x2:(b[0]-ux*h*.8).toFixed(1),y2:(b[1]-uy*h*.8).toFixed(1),style:'stroke:'+col+';stroke-width:'+w+';stroke-linecap:round'+(dash?';stroke-dasharray:6 5':'')},g);
    S('polygon',{points:[[b[0],b[1]],[b[0]-ux*h-uy*h*.5,b[1]-uy*h+ux*h*.5],[b[0]-ux*h+uy*h*.5,b[1]-uy*h-ux*h*.5]].map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' '),style:'fill:'+col},g);
    if(lab)T(g,b[0]+ux*14-6,b[1]+uy*14+5,lab,'m',{style:'fill:'+col})};
  V.axes=(r,lab)=>{[[1,0,0,'x'],[0,1,0,'y'],[0,0,1,'z']].forEach(([a,b,c,l])=>{V.ln([-r*.75*a,-r*.75*b,-r*.75*c],[r*a,r*b,r*c],'stroke:var(--muted);stroke-width:1.2;opacity:.5');if(lab!==false){const q=V.pr([(r+.18)*a,(r+.18)*b,(r+.18)*c]);T(g,q[0]-4,q[1]+5,l,'m',{style:'fill:var(--muted)'})}})};
  V.dot=(p,col,r)=>{const q=V.pr(p);return S('circle',{cx:q[0].toFixed(1),cy:q[1].toFixed(1),r:r||4,style:'fill:'+col},g)};
  function loop(){if(spin&&!drag){az+=.0035;V.draw()}raf=requestAnimationFrame(loop)}
  svg.style.cursor='grab';svg.style.touchAction='none';
  svg.addEventListener('pointerdown',e=>{if(e.target.closest&&e.target.closest('.handle'))return;drag={x:e.clientX,y:e.clientY};svg.style.cursor='grabbing';try{svg.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
  svg.addEventListener('pointermove',e=>{if(!drag)return;const k=360/Math.max(200,svg.getBoundingClientRect().width);az+=(e.clientX-drag.x)*.01*k;el=clamp(el+(e.clientY-drag.y)*.01*k,-.3,1.45);drag={x:e.clientX,y:e.clientY};V.draw()});
  ['pointerup','pointercancel'].forEach(k=>svg.addEventListener(k,()=>{drag=null;svg.style.cursor='grab'}));
  V.setSpin=v=>{spin=v&&!RM;if(opt.btn)opt.btn.setAttribute('aria-pressed',String(spin))};
  V.toggleSpin=()=>V.setSpin(!spin);
  V.start=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)};V.stop=()=>cancelAnimationFrame(raf);
  if(opt.btn){opt.btn.addEventListener('click',V.toggleSpin);V.setSpin(spin)}
  return V}

/* diagramas: setas entre as caixas [data-n], a partir das indicadas em data-de; a seta desenha-se quando a caixa aparece */
W.diag={init(s){const D=$('[data-diag]',s),sv=$('svg.lig',D),qu=D.classList.contains('quadro'),N={},L=[];$$('[data-n]',D).forEach(e=>{N[e.dataset.n]=e});
  $$('[data-de]',D).forEach(e=>e.dataset.de.split(' ').forEach(a=>L.push({a:N[a],b:e,g:S('g',{class:'li'},sv)})));
  const R=e=>({x:e.offsetLeft,y:e.offsetTop,w:e.offsetWidth,h:e.offsetHeight,c:e.offsetLeft+e.offsetWidth/2});
  function sync(){const st=document.body.classList.contains('study');L.forEach(l=>l.g.classList.toggle('on',st||!l.b.classList.contains('step')||l.b.classList.contains('on')))}
  function dr(){if(!D.offsetWidth)return;sv.setAttribute('viewBox','0 0 '+D.offsetWidth+' '+D.offsetHeight);L.forEach(({a,b,g})=>{const p=R(a),q=R(b);let d,x=q.c,y=q.y-3,an=90,lx,ly;
      if(!qu){const e=Math.sign(q.c-p.c),x0=p.c+e*p.w*.22,y0=p.y+p.h+4;x=q.c-e*q.w*.18;d='M'+x0+' '+y0+'L'+x+' '+y;an=Math.atan2(y-y0,x-x0)*180/Math.PI}
      else if(q.y<p.y+p.h&&p.y<q.y+q.h){x=q.x-3;y=(Math.max(p.y,q.y)+Math.min(p.y+p.h,q.y+q.h))/2;an=0;d='M'+(p.x+p.w)+' '+y+'H'+x}
      else if(q.c>p.x&&q.c<p.x+p.w)d='M'+q.c+' '+(p.y+p.h)+'V'+y;
      else if('baixo' in b.dataset)d='M'+p.c+' '+(p.y+p.h)+'V'+(p.y+p.h+q.y)/2+'H'+q.c+'V'+y;
      else{const e=q.c<p.x,x0=e?p.x:p.x+p.w,y0=p.y+p.h/2;d='M'+x0+' '+y0+'H'+q.c+'V'+y;lx=(x0+q.c)/2;ly=y0-6}
      g.innerHTML='';S('path',{class:'fio',d:d,pathLength:1},g);const h=S('path',{class:'pt',d:AH},g);arrowAt(h,x,y,an);if(b.dataset.r&&lx)T(g,lx,ly,b.dataset.r,'',{'text-anchor':'middle'})})}
  sync();dr();new MutationObserver(sync).observe(D,{attributes:true,subtree:true,attributeFilter:['class']});new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});
  if(window.ResizeObserver){const o=new ResizeObserver(dr);o.observe(D);Object.values(N).forEach(e=>o.observe(e))}}};

/* ======================================================================
   Widgets genéricos: perguntas rápidas e flashcards
   ====================================================================== */
W.mcq={init(s){const nn=$('[data-out=n]',s),q=$('[data-out=q]',s),ops=$('[data-out=opts]',s),fb=$('[data-out=fb]',s),sc=$('[data-out=score]',s);
  const MCQ=MCQS[s.dataset.set];let i=0;const st=MCQ.map(()=>null);
  function show(){const it=MCQ[i];nn.textContent='Pergunta '+(i+1)+' de '+MCQ.length;ops.innerHTML='';
    it[1].forEach((o,j)=>{const b=document.createElement('button');b.innerHTML='<b>'+'ABCD'[j]+')</b> '+o;b.addEventListener('click',()=>ans(j));ops.appendChild(b)});
    setTeX(q,it[0]);typeset([ops]);paint()}
  function paint(){const it=MCQ[i],a=st[i];$$('button',ops).forEach((b,j)=>{b.disabled=a!==null;b.className=a===null?'':(j===it[2]?'right':(j===a?'wrong':''))});
    if(a===null){fb.innerHTML='<span class="muted small">Escolha uma opção.</span>'}else setTeX(fb,(a===it[2]?'<span class="good">Certo!</span> ':'<span class="bad">Não está certo.</span> ')+it[3]);
    const ok=st.filter((x,j)=>x===MCQ[j][2]).length,tot=st.filter(x=>x!==null).length;sc.textContent='acertos: '+ok+' / '+tot}
  function ans(j){if(st[i]!==null)return;st[i]=j;paint()}
  $('[data-act=next]',s).addEventListener('click',()=>{i=(i+1)%MCQ.length;show()});$('[data-act=prev]',s).addEventListener('click',()=>{i=(i-1+MCQ.length)%MCQ.length;show()});show()}};
W.flash={init(s){const box=$('[data-out=cards]',s),cards=()=>$$('.flash',box);
  box.addEventListener('click',e=>{const f=e.target.closest('.flash');if(f)f.classList.toggle('virado')});
  box.addEventListener('keydown',e=>{const f=e.target.closest('.flash');if(f&&e.key==='Enter'){f.classList.toggle('virado');e.preventDefault()}});
  $('[data-act=flipall]',s).addEventListener('click',()=>{const cs=cards(),any=cs.some(c=>!c.classList.contains('virado'));cs.forEach(c=>c.classList.toggle('virado',any))});
  $('[data-act=shuffle]',s).addEventListener('click',()=>{const cs=shuf(cards());cs.forEach(c=>{c.classList.remove('virado');box.appendChild(c)})})}};
/* barra de etapas genérica: <div class="stagebar" data-out="sb"> + texto [data-out=st] */
function stageBar(sb,labels,onSet){const bs=labels.map((l,i)=>{const b=document.createElement('button');b.innerHTML=l;b.addEventListener('click',()=>set(i));sb.appendChild(b);return b});
  function set(i){bs.forEach((b,j)=>b.classList.toggle('on',j===i));onSet(i)}typeset([sb]);return{set:set,n:labels.length}}

/* ======================================================================
   Plano em SVG com janela [x0,x1]×[y0,y1] (quadrada) e setas entre pontos
   ====================================================================== */
let clipB=0;
function PlaneB(svg,box,opt){opt=opt||{};const[x0,x1,y0,y1]=box,U=400/(x1-x0),X=x=>(x-x0)*U,Y=y=>400-(y-y0)*U,id='cb'+(clipB++);
  S('defs',{},svg).innerHTML='<clipPath id="'+id+'"><rect x="0" y="0" width="400" height="400" rx="12"/></clipPath>';
  const root=S('g',{'clip-path':'url(#'+id+')'},svg),base=S('g',{},root),dyn=S('g',{},root),top=S('g',{},svg);
  if(!opt.noGrid){for(let k=Math.ceil(x0);k<=x1;k++)S('line',{x1:X(k),y1:0,x2:X(k),y2:400,class:'g0'},base);for(let k=Math.ceil(y0);k<=y1;k++)S('line',{x1:0,y1:Y(k),x2:400,y2:Y(k),class:'g0'},base)}
  if(!opt.noAx){S('line',{x1:0,y1:Y(0),x2:400,y2:Y(0),class:'ax0'},base);S('line',{x1:X(0),y1:0,x2:X(0),y2:400,class:'ax0'},base)}
  const P={U:U,X:X,Y:Y,box:box,dyn:dyn,top:top,base:base,svg:svg,
    clear(){dyn.innerHTML='';top.innerHTML=''},
    seg(p,q,st,par){return S('line',{x1:X(p[0]).toFixed(1),y1:Y(p[1]).toFixed(1),x2:X(q[0]).toFixed(1),y2:Y(q[1]).toFixed(1),style:st||''},par||dyn)},
    path(pts,st,par,closed){return S(closed?'polygon':'polyline',{points:pts.map(p=>X(p[0]).toFixed(1)+','+Y(p[1]).toFixed(1)).join(' '),style:st||'',fill:closed?undefined:'none'},par||dyn)},
    line(d,st,par,through){/* reta que passa por through (ou pela origem) com direção d */const L=Math.hypot(d[0],d[1]);if(L<1e-9)return;const u=[d[0]/L,d[1]/L],c=through||[0,0],R=3*(x1-x0);return P.seg([c[0]-R*u[0],c[1]-R*u[1]],[c[0]+R*u[0],c[1]+R*u[1]],st,par)},
    arrow(p,q,col,w,label,par,lo){par=par||dyn;const ax=X(p[0]),ay=Y(p[1]),bx=X(q[0]),by=Y(q[1]),L=Math.hypot(bx-ax,by-ay);if(L<2)return;const ux=(bx-ax)/L,uy=(by-ay)/L,sh=Math.max(0,L-9);
      S('line',{x1:ax.toFixed(1),y1:ay.toFixed(1),x2:(ax+ux*sh).toFixed(1),y2:(ay+uy*sh).toFixed(1),style:'stroke:'+col+';stroke-width:'+(w||3)+';stroke-linecap:round'},par);
      const h=S('path',{d:AH,style:'fill:'+col},par);arrowAt(h,bx,by,Math.atan2(uy,ux)*180/Math.PI);
      if(label){const o=lo||[0,0];T(par,bx+ux*15-7+o[0],by+uy*15+7+o[1],label,'m',{style:'fill:'+col+';font-size:22px'})}},
    dot(p,col,r,par){return S('circle',{cx:X(p[0]).toFixed(1),cy:Y(p[1]).toFixed(1),r:r||4,style:'fill:'+col},par||dyn)},
    txt(p,t,col,dx,dy,par,cls){cls=cls==null?'m':cls;return T(par||dyn,X(p[0])+(dx||0),Y(p[1])+(dy||0),t,cls,{style:'fill:'+(col||'var(--ink)')+';font-size:'+(cls==='m'?20:16)+'px'})},
    arc(a1,a2,r,col,par){/* arco centrado na origem, de a1 a a2 (radianos, sentido positivo), raio em px */let d=a2-a1;while(d<0)d+=2*Math.PI;while(d>2*Math.PI)d-=2*Math.PI;
      const cx=X(0),cy=Y(0),p1=[cx+r*Math.cos(a1),cy-r*Math.sin(a1)],p2=[cx+r*Math.cos(a1+d),cy-r*Math.sin(a1+d)];
      return S('path',{d:'M'+p1[0].toFixed(1)+' '+p1[1].toFixed(1)+' A'+r+' '+r+' 0 '+(d>Math.PI?1:0)+' 0 '+p2[0].toFixed(1)+' '+p2[1].toFixed(1),style:'fill:none;stroke:'+col+';stroke-width:2'},par||dyn)},
    right(p,d1,d2,col,par){/* marca de ângulo reto no ponto p entre as direções d1 e d2 */const s=12/U,n=v=>{const L=Math.hypot(v[0],v[1])||1;return[v[0]/L*s,v[1]/L*s]};const a=n(d1),b=n(d2);
      return P.path([[p[0]+a[0],p[1]+a[1]],[p[0]+a[0]+b[0],p[1]+a[1]+b[1]],[p[0]+b[0],p[1]+b[1]]],'stroke:'+(col||'var(--muted)')+';stroke-width:1.5;fill:none',par)},
    handle(p,cls){return S('circle',{cx:X(p[0]).toFixed(1),cy:Y(p[1]).toFixed(1),r:9,class:'handle'+(cls?' '+cls:'')},top)},
    toWorld(e){const m=svg.getScreenCTM();if(!m)return[0,0];const pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const q=pt.matrixTransform(m.inverse());return[q.x/U+x0,(400-q.y)/U+y0]}};
  return P}
/* arrastar pontos num PlaneB: pts = [{get(),set(p)}], devolve índice arrastado */
function dragPts(P,pts,onMove,snap){let d=-1;const svg=P.svg;
  svg.addEventListener('pointerdown',e=>{const p=P.toWorld(e);let best=-1,bd=1e9;pts.forEach((h,i)=>{if(h.off&&h.off())return;const q=h.get(),dd=Math.hypot(p[0]-q[0],p[1]-q[1])*P.U;if(dd<bd){bd=dd;best=i}});if(best<0||bd>30)return;d=best;try{svg.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
  svg.addEventListener('pointermove',e=>{if(d<0)return;let p=P.toWorld(e);const[x0,x1,y0,y1]=P.box,m=.25;p=[clamp(p[0],x0+m,x1-m),clamp(p[1],y0+m,y1-m)];
    if(snap!==false){const s=snap||.5,q=[Math.round(p[0]/s)*s,Math.round(p[1]/s)*s];if(Math.hypot(p[0]-q[0],p[1]-q[1])<.16)p=q}
    pts[d].set([Math.round(p[0]*100)/100,Math.round(p[1]*100)/100]);onMove(d)});
  ['pointerup','pointercancel'].forEach(k=>svg.addEventListener(k,()=>{d=-1}))}

/* texto e TeX de vetores */
const nf=x=>Math.abs(x-Math.round(x))<1e-9?String(Math.round(x)).replace('-','−'):f2(x);
const vtx=v=>'('+v.map(nf).join('; ')+')';
const dot2=(a,b)=>a[0]*b[0]+a[1]*b[1], nrm2=a=>Math.hypot(a[0],a[1]);
const ppT=x=>{const t=qT(x);return t[0]==='-'?'('+t+')':t};
const prodSumT=(u,v)=>u.map((x,i)=>ppT(x)+'\\cdot '+ppT(v[i])).join('+');
const sqSumT=u=>u.map(x=>ppT(x)+'^2').join('+');
function rootT(n2){/* √n2 com simplificação */const r=sqrtQT(n2),raw='\\sqrt{'+qT(n2)+'}';return isSq(n2)?raw+'='+r:(r===raw?raw:raw+'='+r)}
function randV(n,m){return[...Array(n)].map(()=>rnd(2*m+1)-m)}
const isPar=(u,v)=>{for(let i=0;i<u.length;i++)for(let j=0;j<u.length;j++)if(u[i]*v[j]!==u[j]*v[i])return false;return true};
const iDot=(u,v)=>u.reduce((s,x,i)=>s+x*v[i],0);
const vecTt=v=>'('+v.map(x=>qT(x).replace(/\\frac/g,'\\tfrac')).join(',')+')';
const ortoNT=(w)=>{const n2=dotQ(w,w),r=sqrtQ(n2);const f=r.b===1?'\\tfrac{1}{'+r.a+'}':'\\tfrac{1}{\\sqrt{'+qT(n2)+'}}';return(r.b===1&&r.a===1?'':f)+vecT(w)};

/* vetores de ℝ³ (numéricos) */
const f3=x=>fx(x,3);
const add3=(a,b)=>a.map((x,i)=>x+b[i]),mul3=(c,a)=>a.map(x=>c*x),dot3=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),nz3=a=>{const L=Math.hypot(...a);return a.map(x=>x/L)},sub3=(a,b)=>a.map((x,i)=>x-b[i]);
/* TeX: c·v com sinal, para somas */
function cvT(c,v,first){c=toQ(c);if(c.n===0)return'';const neg=c.n<0,ab=neg?qn(c):c;const co=qeq(ab,Q(1))?'':(ab.d===1?qT(ab):'\\tfrac{'+ab.n+'}{'+ab.d+'}');return(neg?'-':(first?'':'+'))+co+vecT(v)}
function combT(cs,vs){let s='',first=true;cs.forEach((c,i)=>{const t=cvT(c,vs[i],first);if(t){s+=t;first=false}});return s||'0'}
/* vetor racional como fator × vetor inteiro primitivo */
function facV(v){v=qV(v);const L=v.reduce((l,x)=>lcm(l,x.d),1);const w=v.map(x=>x.n*(L/x.d));const g=w.reduce((a,x)=>gcd(a,x),0)||1;return{f:Q(g,L),w:w.map(x=>x/g)}}
function facVT(v){const r=facV(v);if(qeq(r.f,Q(1)))return vecT(r.w);return(r.f.d===1?qT(r.f):'\\tfrac{'+r.f.n+'}{'+r.f.d+'}')+vecT(r.w)}
/* entrada x/√n simplificada */
function entT(x,n){if(x===0)return'0';const[a,b]=sqrtParts(n);if(b===1)return qT(Q(x,a));const g=gcd(Math.abs(x),a),xn=x/g,an=a/g;const den=(an===1?'':an)+'\\sqrt{'+b+'}';return(xn<0?'-':'')+'\\frac{'+Math.abs(xn)+'}{'+den+'}'}
/* matriz cujas colunas são os vetores vs normalizados */
function PmatT(vs){const ns=vs.map(v=>iDot(v,v));if(ns.every(n=>n===ns[0])){const[a,b]=sqrtParts(ns[0]);const fac=b===1?(a===1?'':'\\frac{1}{'+a+'}'):'\\frac{1}{'+(a===1?'':a)+'\\sqrt{'+b+'}}';return fac+'\\begin{bmatrix}'+vs[0].map((_,i)=>vs.map(v=>v[i]).join('&')).join('\\\\')+'\\end{bmatrix}'}
  return'\\begin{bmatrix}'+vs[0].map((_,i)=>vs.map((v,j)=>entT(v[i],ns[j])).join('&')).join('\\\\[2pt]')+'\\end{bmatrix}'}
const unitT=v=>{const n=iDot(v,v),[a,b]=sqrtParts(n);if(b===1&&a===1)return vecT(v);return'\\tfrac{1}{'+(b===1?a:(a===1?'':a)+'\\sqrt{'+b+'}')+'}'+vecT(v)};
const diagT=ls=>'\\begin{bmatrix}'+ls.map((l,i)=>ls.map((_,j)=>i===j?String(l):'0').join('&')).join('\\\\')+'\\end{bmatrix}';
/* rótulo SVG com índice: base, índice, resto */
function subT(par,x,y,base,sub,rest,col,cls){const t=S('text',{x:x.toFixed(1),y:y.toFixed(1),class:cls==null?'m':cls,style:'fill:'+col},par);const a=S('tspan',{},t);a.textContent=base;const b=S('tspan',{'baseline-shift':'sub',style:'font-size:.72em'},t);b.textContent=sub;if(rest){const c=S('tspan',{},t);c.textContent=rest}return t}
const lamF=l=>l===0?'\\lambda':'(\\lambda'+(l>0?'-'+l:'+'+(-l))+')';

/* ======================================================================
   O plano transformado por uma matriz (temas 5 e 6)
   ====================================================================== */
/* plano: transformação genérica com quadrícula, vetor, círculo e (opcionalmente) retas próprias */
const PRESETS={
  mot:[['Exemplo',[1,1,-2,4]],['Rotação 90°',[0,-1,1,0]],['Reflexão em y = x',[0,1,1,0]],['Cisalhamento',[1,1,0,1]],['Homotetia (×2)',[2,0,0,2]],['Projeção no eixo x',[1,0,0,0]]],
  gal:[['Rotação 90°',[0,-1,1,0]],['Reflexão em y = x',[0,1,1,0]],['Cisalhamento',[1,1,0,1]],['Homotetia 2I',[2,0,0,2]],['Projeção no eixo x',[1,0,0,0]],['Exemplo',[1,1,-2,4]],['T(x,y) = (3x+6y, x+2y)',[3,6,1,2]]]};
const SUBD={'0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉','-':'₋'};
const eLab=l=>Math.abs(l-Math.round(l))<1e-9?'E'+String(Math.round(l)).replace(/./g,c=>SUBD[c]||c):'E';
/* valores próprios por ordem crescente (o menor fica a verde) */
function eig2s(m){const E=eig2(m);if(E.l&&E.l.length===2&&E.v&&E.l[0]>E.l[1]){E.l=[E.l[1],E.l[0]];E.v=[E.v[1],E.v[0]]}return E}
/* interpolação I → M: as rotações (com mudança de escala) rodam, as outras interpolam linearmente */
function interpM(m,t){const isR=Math.abs(m[0]-m[3])<1e-9&&Math.abs(m[1]+m[2])<1e-9&&Math.abs(m[2])>1e-9;if(!isR)return lerpM([1,0,0,1],m,t);
  const r=Math.hypot(m[0],m[2]),th=Math.atan2(m[2],m[0]),k=1+(r-1)*t,c=Math.cos(th*t),sn=Math.sin(th*t);return[k*c,-k*sn,k*sn,k*c]}
W.plano={init(s){const pn=$('.panel',s),cfg=JSON.parse(pn.dataset.cfg),svg=$('svg.pl',pn),P=Plane(svg,cfg.range||4),noE=!!cfg.noEig;
  let m=cfg.m.slice(),t=cfg.t||0,v=cfg.v.slice(),show=Object.assign({},cfg.show),stop=null,E=eig2s(m);
  const rt=$('[data-in=t]',pn),ro=$('[data-out=ro]',pn),mtx=$('[data-out=mtx]',pn);
  const ins=mtx?[0,1,2,3].map(i=>{const e=document.createElement('input');e.type='number';e.step='0.5';e.value=m[i];e.setAttribute('aria-label','entrada '+(i+1));
    e.addEventListener('input',()=>{const x=parseFloat(e.value.replace(',','.'));if(isFinite(x)){m[i]=x;E=eig2s(m);markPre();draw()}});mtx.appendChild(e);return e}):[];
  if(!cfg.edit)ins.forEach(e=>e.disabled=true);
  const TG=[['grid','Quadrícula'],['vec','Vetor v'],['circ','Círculo']].concat(noE?[]:[['eig','Retas próprias']]);
  const tg=$('[data-out=tog]',pn);if(tg)TG.forEach(([k,l])=>{const b=document.createElement('button');b.textContent=l;b.setAttribute('aria-pressed',String(!!show[k]));
    b.addEventListener('click',()=>{show[k]=!show[k];b.setAttribute('aria-pressed',String(!!show[k]));draw()});tg.appendChild(b)});
  const pre=$('[data-out=pre]',pn),pbs=[],PS=cfg.presets===true?PRESETS.gal:(PRESETS[cfg.presets]||[]);
  PS.forEach(([l,M])=>{const b=document.createElement('button');b.textContent=l;b.addEventListener('click',()=>{m=M.slice();ins.forEach((e,i)=>e.value=m[i]);E=eig2s(m);markPre();play()});pre.appendChild(b);pbs.push([b,M])});
  function markPre(){pbs.forEach(([b,M])=>b.setAttribute('aria-pressed',String(M.every((x,i)=>x===m[i]))))}
  function eigInfo(){if(E.none)return'Sem valores próprios reais: p(λ) não tem raízes reais.';
    if(E.all)return'λ = '+f2(E.l[0])+' e todas as direções são próprias.';
    if(E.dbl)return'λ = '+f2(E.l[0])+' (raiz dupla), uma só reta própria.';
    return'λ₁ = '+f2(E.l[0])+' (verde), λ₂ = '+f2(E.l[1])+' (roxo).'}
  function draw(){P.clear();const M=interpM(m,t);
    if(show.grid){P.grid(M);P.poly([[0,0],apM(M,[1,0]),apM(M,[1,1]),apM(M,[0,1])],'sq')}
    if(!noE&&show.eig&&!E.none&&!E.all){P.eigLine(E.v[0],'eA',eLab(E.l[0]));if(E.v[1])P.eigLine(E.v[1],'eB',eLab(E.l[1]))}
    if(show.circ){const c0=[],c1=[];for(let j=0;j<=96;j++){const a=2*Math.PI*j/96,p=[Math.cos(a),Math.sin(a)];c0.push(p);c1.push(apM(M,p))}
      P.path(c0,'circ0');P.poly(c1,'circ1');for(let j=0;j<16;j++){const a=2*Math.PI*j/16,p=apM(M,[Math.cos(a),Math.sin(a)]);P.seg([0,0],p,'','stroke:var(--blue);stroke-width:1.2;opacity:.5')}}
    if(show.grid){P.arrow(apM(M,[1,0]),'var(--accent)',2.4,'');P.arrow(apM(M,[0,1]),'var(--teal)',2.4,'')}
    let txt=noE?'':eigInfo()+'<br>';
    if(show.vec){const w=apM(M,v),Av=apM(m,v);P.arrow(v,'var(--blue)',2.6,'v');if(t>0.02)P.arrow(w,'var(--accent)',3.2,t>.98?'Av':'');
      const h=S('circle',{cx:P.X(v[0]),cy:P.Y(v[1]),r:9,class:'handle'},P.top);
      const cr=v[0]*Av[1]-v[1]*Av[0],nv=Math.hypot(...v),na=Math.hypot(...Av);const par=na<1e-6||Math.abs(cr)<0.01*nv*Math.max(na,1e-6);
      txt+='v = <b>'+vtxt(v)+'</b> → Av = <b>'+vtxt(Av)+'</b> ';
      if(par){const l=na<1e-6?0:(Av[0]*v[0]+Av[1]*v[1])/(nv*nv);h.classList.add('hot');
        if(noE)txt+=na<1e-6?'<span class="good">Av = 0: v é transformado no vetor nulo.</span>':l>0?'<span class="good">Av = '+f2(l)+'·v: v não mudou de direção!</span>':'<span class="good">Av = '+f2(l)+'·v: mesma direção, sentido contrário.</span>';
        else txt+='<span class="good">Av = '+f2(l)+'·v: vetor próprio!</span>'}
      else txt+='<span class="muted">(muda de direção)</span>'}
    ro.innerHTML=txt}
  let drag=false;
  function mv(e){let p=P.toWorld(e);const r=Math.hypot(p[0],p[1]);if(r>P.R*.95){p=[p[0]*P.R*.95/r,p[1]*P.R*.95/r]}
    if(noE){const q=[Math.round(p[0]*2)/2,Math.round(p[1]*2)/2];if(Math.hypot(p[0]-q[0],p[1]-q[1])<0.13&&(q[0]||q[1]))p=q}
    else if(!E.none&&!E.all&&r>.2){E.v.forEach(d=>{if(!d)return;const L=Math.hypot(d[0],d[1]),u=[d[0]/L,d[1]/L],pr=p[0]*u[0]+p[1]*u[1];const dist=Math.abs(p[0]*u[1]-p[1]*u[0]);if(dist<0.14)p=[pr*u[0],pr*u[1]]})}
    v=[Math.round(p[0]*100)/100,Math.round(p[1]*100)/100];draw()}
  svg.addEventListener('pointerdown',e=>{if(!show.vec)return;const p=P.toWorld(e);if(Math.hypot(p[0]-v[0],p[1]-v[1])*P.U>30)return;drag=true;try{svg.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
  svg.addEventListener('pointermove',e=>{if(drag)mv(e)});['pointerup','pointercancel'].forEach(k=>svg.addEventListener(k,()=>{drag=false}));
  rt.addEventListener('input',()=>{stop&&stop();t=rt.value/1000;draw()});
  function play(){stop&&stop();const t1=t>0.99?0:t;t=t1;stop=animate(1600*(1-t1)+200,u=>{t=t1+(1-t1)*ease(u);rt.value=Math.round(t*1000);draw()})}
  $('[data-act=play]',pn).addEventListener('click',play);markPre();rt.value=t*1000;draw();
  s._leave=()=>{stop&&stop()}}};

/* ======================================================================
   Eliminação de Gauss e de Gauss–Jordan com registo de todos os passos
   o = {cols: colunas em que se procuram pivots, jordan: continuar até à forma reduzida, det: só trocas e L_i − f·L_j}
   ====================================================================== */
function elim(M0,o){o=o||{};let M=M0.map(r=>r.map(toQ));const n=M.length,m=M[0].length,mc=o.cols||m,cl=()=>M.map(r=>r.slice()),ch=[{M:cl(),ops:[]}],piv=[];let r=0,trocas=0;
  const div=(a,b)=>qdiv(a,b).d===1,um=a=>a.d===1&&Math.abs(a.n)===1;
  const abate=(i,c,k,ops)=>{if(qz(M[i][c]))return;const f=qdiv(M[i][c],M[k][c]);
    if(f.d===1||o.det){M[i]=M[i].map((x,j)=>qsub(x,qmul(f,M[k][j])));ops.push(opT(i,1,f,k))}
    else{M[i]=M[i].map((x,j)=>qsub(qmul(Q(f.d),x),qmul(Q(f.n),M[k][j])));ops.push(opT(i,f.d,Q(f.n),k))}};
  for(let c=0;c<mc&&r<n;c++){const nz=[];for(let i=r;i<n;i++)if(!qz(M[i][c]))nz.push(i);if(!nz.length)continue;
    let p=nz[0]===r&&(um(M[r][c])||nz.every(i=>div(M[i][c],M[r][c])))?r:nz.find(i=>um(M[i][c]));if(p===undefined)p=nz[0];
    if(p!==r){const t=M[p];M[p]=M[r];M[r]=t;trocas++;ch.push({M:cl(),ops:['L_'+(r+1)+'\\leftrightarrow L_'+(p+1)]})}
    const ops=[];for(let i=r+1;i<n;i++)abate(i,c,r,ops);if(ops.length)ch.push({M:cl(),ops:ops});piv.push(c);r++}
  const esc=ch.length-1;
  if(o.jordan){const norm=forca=>{const ops=[];piv.forEach((c,k)=>{const pv=M[k][c];if(qeq(pv,Q(1))||(!forca&&!M[k].every(x=>div(x,pv))))return;M[k]=M[k].map(x=>qdiv(x,pv));ops.push(scT(k,pv))});if(ops.length)ch.push({M:cl(),ops:ops})};
    norm(false);for(let k=piv.length-1;k>0;k--){const ops=[];for(let i=k-1;i>=0;i--)abate(i,piv[k],k,ops);if(ops.length){ch.push({M:cl(),ops:ops.reverse()});norm(false)}}norm(true)}
  return{ch:ch,R:M,piv:piv,trocas:trocas,esc:esc}}
/* matriz com barra antes das últimas k colunas (k=0: sem barra); piv = colunas dos pivots, a vermelho */
const barT=(M,k,piv,alt)=>'\\left[\\begin{array}{'+'r'.repeat(M[0].length-(k||0))+(k?'|'+'r'.repeat(k):'')+'}'+M.map((r,i)=>r.map((x,j)=>piv&&piv[i]===j?'\\pv{'+qT(x)+'}':qT(x)).join('&')+(alt&&alt[i]?'\\vphantom{\\tfrac12}':'')).join('\\\\')+'\\end{array}\\right]';
const detT=M=>'\\begin{vmatrix}'+M.map(r=>r.map(qT).join('&')).join('\\\\')+'\\end{vmatrix}';
/* operações escritas à direita das linhas que mudam, numa matriz com n linhas; alt[i]: linha com frações, que é mais alta */
const VP='\\vphantom{\\tfrac12}';
const opsT=(n,ops,alt)=>{const l=Array(n).fill('\\phantom{(L_1)}');ops.forEach(o=>{l[+/L_(\d)/.exec(o)[1]-1]='('+o+')'});return'\\;\\op{\\begin{array}{l}'+l.map((x,i)=>x+(alt&&alt[i]?VP:'')).join('\\\\')+'\\end{array}}'};
/* cadeia de matrizes em HTML, cada uma com as operações que lhe vão ser aplicadas: muda de linha antes de cada seta, conforme a largura */
const cadH=(ch,k,piv)=>'<div class="cad">'+ch.map((c,i)=>{const fim=i===ch.length-1,ops=fim?[]:ch[i+1].ops,alt=c.M.map((r,j)=>r.some(x=>toQ(x).d!==1)||ops.some(o=>/frac/.test(o)&&+/L_(\d)/.exec(o)[1]===j+1));
  return'<span>\\('+(i?'\\longrightarrow':'')+barT(c.M,k,fim?piv:null,alt)+(fim?'':opsT(c.M.length,ops,alt))+'\\)</span>'}).join('')+'</div>';

/* ---------- sistemas em TeX ---------- */
const varsN=m=>m<=4?['x','y','z','w'].slice(0,m):[...Array(m)].map((_,i)=>'x_{'+(i+1)+'}');
/* combinação linear de símbolos: [2,-1,0],[x,y,z] → 2x-y */
function lcT(c,v){let s='';c.forEach((a,i)=>{a=toQ(a);if(qz(a))return;const b=a.n<0?qn(a):a,co=v[i]===''?qT(b):(qeq(b,Q(1))?'':qT(b));s+=(a.n<0?'-':(s?'+':''))+co+v[i]});return s||'0'}
const eqT=(r,v)=>lcT(r.slice(0,-1),v)+'='+qT(r[r.length-1]);
/* sistema com as incógnitas alinhadas em coluna, sempre pela mesma ordem */
const sisT=(M,v)=>{const m=v.length;return'\\left\\{\\begin{alignedat}{'+(m+1)+'}'+M.map(r=>{let p=true;const c=r.slice(0,m).map((a,i)=>{a=toQ(a);if(qz(a))return i?'&&':'';const b=a.n<0?qn(a):a,t=(qeq(b,Q(1))?'':qT(b))+v[i],s=a.n<0?'-':p?'':'+';p=false;return i?'&{}'+s+'{}&'+t:s+t});return c.join('')+(p?'0':'')+'&{}={}&'+qT(r[m])}).join('\\\\')+'\\end{alignedat}\\right.'};
/* solução geral de [R|b] em escada reduzida, com mc incógnitas */
function solGer(R,piv,mc,v){v=v||varsN(mc);const free=[...Array(mc).keys()].filter(j=>piv.indexOf(j)<0),b=k=>R[k].length>mc?R[k][mc]:Q(0);
  const eqs=piv.map((c,k)=>v[c]+'='+lcT([b(k)].concat(free.map(f=>qn(R[k][f]))),[''].concat(free.map(f=>v[f]))));
  const part=[...Array(mc)].map(()=>Q(0));piv.forEach((c,k)=>{part[c]=b(k)});
  const dirs=free.map(f=>{const d=[...Array(mc)].map(()=>Q(0));d[f]=Q(1);piv.forEach((c,k)=>{d[c]=qn(R[k][f])});return d});
  const comp=[...Array(mc)].map((_,j)=>{const k=piv.indexOf(j);return k<0?v[j]:lcT([b(k)].concat(free.map(f=>qn(R[k][f]))),[''].concat(free.map(f=>v[f])))});
  return{free:free,eqs:eqs,part:part,dirs:dirs,comp:comp,vars:v}}
const listaT=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' e '+a[a.length-1];

/* ======================================================================
   Peças comuns dos exercícios e dos treinos
   ====================================================================== */
/* botões de escolha: ops = [[chave, rótulo], …]; devolve a função que escolhe */
function segBtns(seg,ops,on,ini){const bs=ops.map(([k,l])=>{const b=document.createElement('button');b.type='button';b.innerHTML=l;b.addEventListener('click',()=>set(k));seg.appendChild(b);return b});
  function set(k){ops.forEach((o,i)=>bs[i].setAttribute('aria-pressed',String(o[0]===k)));on(k)}
  ops.forEach((o,i)=>bs[i].setAttribute('aria-pressed',String(o[0]===(ini===undefined?ops[0][0]:ini))));typeset([seg]);return set}
/* exercício aleatório com resolução passo a passo: gen(tipo) devolve {en, h, fim} */
function exAleat(s,tipos,gen){const en=$('[data-out=enun]',s),sp=stepper($('[data-out=steps]',s),$('[data-act=next]',s),$('[data-act=all]',s)),seg=$('[data-out=tseg]',s);let tp=tipos?tipos[0][0]:null;
  function nw(){let r=null;for(let i=0;i<20&&!r;i++)r=gen(tp);if(!r)return;setTeX(en,r.en);sp.set(r.h);if(r.fim)r.fim()}
  if(tipos&&seg)segBtns(seg,tipos,k=>{tp=k;nw()});
  $('[data-act=new]',s).addEventListener('click',nw);nw()}
/* exercícios de classificação com itens por ordem aleatória: BANCOS[set] = {ops:[…], it:[[enunciado, índice certo, explicação], …]} ou {ops, gen()} */
const MCQS={},BANCOS={};
W.banco={init(s){const B=BANCOS[s.dataset.set],q=$('[data-out=q]',s),ops=$('[data-out=opts]',s),fb=$('[data-out=fb]',s),sc=$('[data-out=score]',s);let fila=[],it=null,ok=0,tot=0,done=false;
  function nq(){if(B.gen)it=B.gen();else{if(!fila.length)fila=shuf(B.it.slice());it=fila.pop()}
    done=false;const O=it[3]||B.ops;ops.innerHTML='';O.forEach((o,j)=>{const b=document.createElement('button');b.type='button';b.innerHTML=o;b.addEventListener('click',()=>ans(j,b));ops.appendChild(b)});typeset([ops]);
    setTeX(q,'<div>'+it[0]+'</div>');fb.innerHTML='<span class="muted small">Escolha uma opção.</span>'}
  function ans(j,b){if(done)return;done=true;tot++;const c=j===it[1];if(c)ok++;$$('button',ops).forEach((x,i)=>{x.disabled=true;if(i===it[1])x.classList.add('right')});if(!c)b.classList.add('wrong');
    setTeX(fb,(c?'<span class="good">Certo!</span> ':'<span class="bad">Não está certo.</span> ')+it[2]);sc.textContent='acertos: '+ok+' / '+tot}
  $('[data-act=new]',s).addEventListener('click',nq);nq();sc.textContent='acertos: 0 / 0'}};
/* matriz em HTML, com células que se podem destacar: devolve as células */
function hMat(el,M,cls){el.className='hm '+(cls||'');el.style.gridTemplateColumns='repeat('+M[0].length+',auto)';el.innerHTML='';return M.map(r=>r.map(x=>{const c=document.createElement('span');c.innerHTML=typeof x==='object'?qH(x):String(x).replace('-','−');el.appendChild(c);return c}))}
const qH=a=>{a=toQ(a);const t=String(Math.abs(a.n));return(a.n<0?'−':'')+(a.d===1?t:'<sup>'+t+'</sup>⁄<sub>'+a.d+'</sub>')};
/* plano ax+by+cz=d recortado pelo cubo [-r,r]³ numa vista 3D */
function plano3(V,p,r,cor,op){const[a,b,c,d]=p,E=[],K=[-r,r];
  for(let i=0;i<3;i++)for(const u of K)for(const v of K){const co=[a,b,c],j=(i+1)%3,k=(i+2)%3;if(Math.abs(co[i])<1e-9)continue;const x=(d-co[j]*u-co[k]*v)/co[i];if(Math.abs(x)<=r+1e-9){const q=[0,0,0];q[i]=x;q[j]=u;q[k]=v;if(!E.some(e=>Math.hypot(e[0]-q[0],e[1]-q[1],e[2]-q[2])<1e-6))E.push(q)}}
  if(E.length<3)return null;const ct=mul3(1/E.length,E.reduce(add3)),n=nz3([a,b,c]),e1=nz3(sub3(E[0],ct)),e2=[n[1]*e1[2]-n[2]*e1[1],n[2]*e1[0]-n[0]*e1[2],n[0]*e1[1]-n[1]*e1[0]];
  E.sort((p,q)=>Math.atan2(dot3(sub3(p,ct),e2),dot3(sub3(p,ct),e1))-Math.atan2(dot3(sub3(q,ct),e2),dot3(sub3(q,ct),e1)));
  return V.poly(E,'fill:'+cor+';fill-opacity:'+(op||.16)+';stroke:'+cor+';stroke-width:1.4;stroke-opacity:.7')}

/* ---------- arranque: chamar no fim do script de cada baralho ---------- */
function start(){colaDOM($('#stage')||document.body);buildIdx();buildSecs();bindSegs();
  slides.forEach(s=>{const k=s.dataset.w;if(k&&W[k]){try{W[k].init(s)}catch(e){console.error('widget '+k,e)}}else if(k)console.error('widget em falta: '+k)});
  setStudy(study);const i0=idxOf(location.hash.slice(1));go(i0>=0?i0:0,'start');
  setTimeout(()=>{const l=$('#loading');if(l)l.classList.add('off')},9000);
  mjReady().then(()=>{fixWide(document);if(slides[cur])ajustar(slides[cur])});
  let rzT=0;window.addEventListener('resize',()=>{clearTimeout(rzT);rzT=setTimeout(()=>{fixWide(document);if(slides[cur])ajustar(slides[cur])},200)})}
