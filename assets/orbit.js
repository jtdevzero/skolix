'use strict';
window.Orbit=({main,items,prog,esc,link})=>{
 const $=s=>main.querySelector(s);
 const href=(path,name)=>'<a href="#/'+esc(path)+'">'+esc(name)+' →</a>';
 const menu=()=>'<nav class="orbitNav" aria-label="Akadémia">'+[['orbit','Tudásprofil'],['models','Kísérletek'],['company','DunaTel zárás'],['evidence','Munkanapló']].map(([p,n])=>href(p,n)).join('')+'</nav>';
 const level=x=>!prog.done[x.id]?0:1+Math.min(4,prog.quiz[x.id]?.b||0);
 const levels=['Kezdés előtt','Megnézve','Helyes válasz','Két siker','Három siker','Négy vagy több siker'];
 const rank=x=>{
   const q=prog.quiz[x.id];
   if(q?.n&&q.b===0)return 0;
   if(q&&q.d<=Date.now())return 1;
   if(prog.done[x.id]&&!q)return 2;
   if(prog.last===x.id&&!prog.done[x.id])return 3;
   return prog.done[x.id]?5:4;
 };
 const reasons=['Javítsd a legutóbbi hibát','Eljött az ismétlés ideje','Próbáld ki a lecke kvízét','Folytasd a félbehagyott leckét','Új anyag','Frissítsd fel a tudásod'];
 function plan(){
   const role=AK.karrier.find(r=>JSON.stringify(r.id)===read('skolix-career'));
   const ordered=items.slice().sort((a,b)=>rank(a)-rank(b)||Number(!!role?.k.includes(b.k.id))-Number(!!role?.k.includes(a.k.id)));
   $('#work4').innerHTML='<section><h2>Mai útvonal</h2><p>A hibák és az esedékes ismétlések kerülnek előre. Azonos helyzetben a választott pálya élvez elsőbbséget.</p><div class="tabs4">'+[5,15,30].map(n=>'<button data-time="'+n+'">'+n+' perc</button>').join('')+'</div><div id="queue4"></div></section><section><h2>Tudásszintek</h2><p>A megtekintés után az egymást követő helyes kvízválaszokat számoljuk. Hibánál a sorozat újraindul.</p>'+levels.slice(1).map((name,i)=>{
     const n=items.filter(x=>level(x)===i+1).length;
     return '<label>'+esc(name)+' · '+n+'<progress max="'+items.length+'" value="'+n+'"></progress></label>';
   }).join('')+href('ismetles','Ismétlő')+'</section><section><h2>Akadémiák</h2>'+href('library','Fogalmak és leckék')+'<div id="schools4"></div></section>';
   const buttons=main.querySelectorAll('[data-time]');
   buttons.forEach(b=>b.onclick=()=>{
     buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
     $('#queue4').innerHTML=ordered.slice(0,Number(b.dataset.time)/5).map(x=>'<article><small>'+esc(reasons[rank(x)])+'</small>'+link(x)+'<span>'+esc(levels[level(x)])+'</span></article>').join('');
   });
   buttons[1].click();
   schools();
 }
 function read(key){try{return localStorage.getItem(key)}catch{return null}}
 function open(p){
   const name={orbit:'Tudásprofil',models:'Kísérletek',company:'DunaTel zárás',evidence:'Munkanapló'}[p[0]];
   document.title=name+' — SKOLIX';
   main.innerHTML='<div class="eyebrow">SKOLIX / 4.0</div><h1>'+esc(name)+'</h1>'+menu()+'<div id="work4"></div>';
   ({orbit:plan,models,company,evidence})[p[0]](p[1]);
 }
 return {menu,open,has:id=>['orbit','models','company','evidence'].includes(id)};
};
