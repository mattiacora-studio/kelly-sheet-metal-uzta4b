(()=>{const d=document,root=d.documentElement,$=(s,e=d)=>e.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const m=$('.menu'),n=$('.nav');const set=o=>{n.classList.toggle('open',o);m.setAttribute('aria-expanded',o);m.textContent=o?'Close':'Menu'};
m.onclick=()=>set(!n.classList.contains('open'));n.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
d.addEventListener('keydown',e=>{if(e.key==='Escape'&&n.classList.contains('open')){set(false);m.focus()}});
// light moves along the steel with the scroll, and with a mouse
const slide=$('.slide'),glint=$('.glint');let busy=false,mx=.3;
const move=()=>{busy=false;const t=Math.min(1.15,mx+scrollY/900);glint.style.transform=`translateX(${t*innerWidth-glint.offsetWidth/2}px)`};
const ask=()=>{if(!busy){busy=true;requestAnimationFrame(move)}};move();
if(!still){addEventListener('scroll',ask,{passive:true});$('.duct').addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=e.clientX/innerWidth-scrollY/900;ask()}},{passive:true})}
// intro
if(root.classList.contains('intro')){const duct=$('.duct'),cover=$('.cover'),logo=$('img',cover),r=slide.getBoundingClientRect(),off=innerHeight/2-(duct.getBoundingClientRect().top+slide.offsetTop+slide.offsetHeight/2);
 const img=new Image();img.src='assets/duct.jpg';let over=false;const A=[];
 const end=()=>{if(over)return;over=true;root.classList.remove('intro');A.forEach(a=>a.cancel());['pointerdown','keydown','wheel','touchmove'].forEach(t=>removeEventListener(t,end))};
 const play=()=>{if(over)return;const E='cubic-bezier(.16,.72,.2,1)',f='both';
  slide.style.animation='none';cover.style.animation='none';
  A.push(slide.animate([{transform:'translateX(-112%)'},{transform:'none'}],{duration:1300,easing:E,fill:f}),
   logo.animate([{opacity:0},{opacity:1,offset:.45},{opacity:1,offset:.9},{opacity:0}],{duration:1350,delay:800,fill:f}),
   ...[...duct.querySelectorAll('.rod')].map(x=>x.animate([{opacity:0},{opacity:1}],{duration:500,delay:2300,fill:f})),
   duct.animate([{transform:`translateY(${off}px)`},{transform:'none'}],{duration:950,delay:2250,easing:'cubic-bezier(.6,0,.2,1)',fill:f}),
   cover.animate([{opacity:1},{opacity:0}],{duration:800,delay:2250,easing:'ease-in-out',fill:f}));
  const words=d.querySelector('.top .wrap').animate([{opacity:0},{opacity:1}],{duration:450,delay:2850,easing:'ease-out',fill:f});A.push(words);words.finished.then(end,()=>{})};
 img.decode().then(play,play);['pointerdown','keydown','wheel','touchmove'].forEach(t=>addEventListener(t,end,{passive:true}))}
// phone bar: only when no request button is on screen
const bar=$('.bar');if(bar){const on=new Set();const io=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?on.add(e.target):on.delete(e.target));tick()});const tick=()=>bar.classList.toggle('on',!on.size&&scrollY>200);addEventListener('scroll',tick,{passive:true});d.querySelectorAll('main .btn,.ask form,.foot').forEach(b=>io.observe(b))}
// request form: checked here, never sent
const form=$('#request');if(form){const q=new URLSearchParams(location.search);q.forEach((v,k)=>form.querySelectorAll(`[name="${CSS.escape(k)}"]`).forEach(i=>{if(i.value===v)i.checked=true}));
 const file=$('[type=file]',form),lab=$('.file span');file.onchange=()=>{const n=[...file.files].map(x=>x.name);lab.textContent=n.length?(n.length>1?n.length+' files: ':'')+n.join(', '):'Add photos or drawings'};
 const need=[['address','Add the address of the building.'],['name','Add your name.'],['contact','Add a phone number or an email address.']];
 const so=$('.sofar'),sets=form.querySelectorAll('fieldset'),bl=q.get('building'),wk=q.getAll('work').filter(v=>[...form.elements.work].some(i=>i.value===v));
 if(wk.length&&['Commercial','Residential','Industrial'].includes(bl)){$('span',so).textContent=`${bl} building: ${wk.join(', ').toLowerCase()}`;so.hidden=false;sets.forEach(s=>s.hidden=true);$('.link',so).onclick=()=>{so.hidden=true;sets.forEach(s=>s.hidden=false);$('input',sets[0]).focus()}}
 const mark=(i,msg)=>{const e=$('#'+i.id+'-err');e.textContent=msg;e.hidden=!msg;i.setAttribute('aria-invalid',!!msg)};
 const bad=i=>{const v=i.value.trim();if(!v)return need.find(x=>x[0]===i.name)[1];if(i.name==='contact'&&!/^\S+@\S+\.\S+$/.test(v)&&v.replace(/\D/g,'').length<10)return 'Check this. A phone number needs 10 digits and an email needs an @.';return ''};
 form.querySelectorAll('[name=work]').forEach(i=>i.onchange=()=>{if(form.querySelector('[name=work]:checked'))$('#work-err').hidden=true});
 need.forEach(([k])=>{const i=form.elements[k];i.addEventListener('input',()=>{if(i.getAttribute('aria-invalid')==='true')mark(i,bad(i))})});
 form.addEventListener('focusin',e=>{if(matchMedia('(pointer:coarse)').matches&&e.target.matches('input:not([type=radio],[type=checkbox],[type=file]),textarea'))setTimeout(()=>{const v=visualViewport,r=e.target.getBoundingClientRect();scrollBy({top:r.top-v.height*.28,behavior:still?'auto':'smooth'})},320)});
 const out=$('.done');
 form.onsubmit=e=>{e.preventDefault();let first;need.forEach(([k])=>{const i=form.elements[k],b=bad(i);mark(i,b);if(b&&!first)first=i});const ok=form.querySelector('[name=work]:checked'),we=$('#work-err');we.hidden=!!ok;we.textContent=ok?'':'Choose the work, or Not sure.';if(!ok){$('.sofar').hidden=true;sets.forEach(s=>s.hidden=false);first=form.elements.work[0];first.focus({preventScroll:true});sets[1].scrollIntoView({block:'start',behavior:still?'auto':'smooth'});return}if(first){first.focus();return}
  const D=new FormData(form),rows=[['Building',D.get('building')],['Work',D.getAll('work').join(', ')],['Address',D.get('address')],['Details',D.get('details')],['Files',[...file.files].map(x=>x.name).join(', ')],['Name',D.get('name')],['Contact',D.get('contact')]];
  const dl=$('dl',out);dl.textContent='';rows.forEach(([a,b])=>{if(!b)return;const t=d.createElement('dt'),v=d.createElement('dd');t.textContent=a;v.textContent=b;dl.append(t,v)});
  form.hidden=true;out.hidden=false;out.focus();out.scrollIntoView({block:'start',behavior:still?'auto':'smooth'})};
 $('.link',out).onclick=()=>{out.hidden=true;form.hidden=false;form.elements.name.focus()}}
})();
