'use strict';
window.Studio=function({main,items,prog,esc,link,panel,toast}){
 const $=s=>main.querySelector(s);
 const views={plan:'Tanulási terv',work:'Gyakorlótér',shelf:'Portfólió'};
 const nav=()=>'<nav class="sx" aria-label="Saját műhely">'+Object.entries(views).map(([id,t])=>'<a href="#/studio/'+esc(id)+'">'+esc(t)+'</a>').join('')+'</nav>';
 function context(k,l){
   const i=k.leckek.indexOf(l);
   const prev=i&&items.find(x=>x.l===k.leckek[i-1]);
   $('.helper').insertAdjacentHTML('afterend','<div class="sx">'+(prev?link(prev,'Előzmény · '+prev.l.cim):'')+'<a href="#/studio/plan">Saját terv</a></div>');
 }
 const map=v=>v&&typeof v==='object'&&!Array.isArray(v);
 const all=(v,test)=>map(v)&&Object.entries(v).every(([k,x])=>/^[a-z0-9-]+\/[a-z0-9-]+$/.test(k)&&test(x));
 const num=x=>Number.isSafeInteger(x)&&x>=0;
 const checks={
   'ai-kurzus-v1':v=>map(v)&&all(v.done,x=>[0,1,true,false].includes(x))&&all(v.bm,x=>[0,1,true,false].includes(x))&&
     all(v.quiz,q=>map(q)&&[q.b,q.d,q.n,q.ok].every(num)&&q.b<=4&&q.ok<=q.n&&q.d<8640000000000000)&&
     Array.isArray(v.days)&&v.days.every(d=>typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d)&&Number.isFinite(Date.parse(d)))&&typeof v.last==='string'&&(!v.last||/^[a-z0-9-]+\/[a-z0-9-]+$/.test(v.last)),
   'skolix-notes-v1':v=>all(v,t=>typeof t==='string'&&t.length<=3000),
   'skolix-week-v1':v=>num(v)&&v>=1&&v<=7,
   'skolix-career':v=>AK.karrier.some(r=>r.id===v),
   'skolix-report-v1':v=>map(v)&&[0,1,2].includes(v.month)&&Array.isArray(v.rounds)&&v.rounds.length===3&&v.rounds.every((r,i)=>map(r)&&[0,1,2,3].includes(r.step)&&(r.step===0?r.row===-1:[[1,2],[0,3],[2,3]][i].includes(r.row))),
   'skolix-projects':v=>map(v)&&Object.entries(v).every(([id,t])=>/^lab-\d{1,2}$/.test(id)&&typeof t==='string'&&t.length<=1000)
 };
 for(const r of AK.karrier)checks['skolix-boss-'+r.id]=v=>v===true;
 function download(name,data){
   const a=document.createElement('a');
   a.href=URL.createObjectURL(new Blob([data],{type:'text/plain;charset=utf-8'}));
   a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
 }
 function backup(){
   main.insertAdjacentHTML('afterbegin',panel('Teljes mentés','<p>A haladás, jegyzetek, heti cél, pálya, küldetések, riportok és projektek együtt. A fájl személyes jegyzeteket tartalmazhat.</p><div class="sx"><button id="exportAll">Teljes mentés</button><label>Visszaállítás<input type="file" id="importAll" accept=".json"></label></div><p role="status" id="restoreMsg"></p>'));
   const keys=Object.keys(checks);
   const format='skolix-full-1';
   function validate(data){
     if(!map(data)||!Object.hasOwn(data,'ai-kurzus-v1'))throw Error();
     for(const [k,v] of Object.entries(data))if(!Object.hasOwn(checks,k)||!checks[k](v))throw Error();
   }
   $('#exportAll').onclick=()=>{
     try{
       const data={};
       for(const k of keys)if(localStorage.getItem(k)!==null)data[k]=JSON.parse(localStorage.getItem(k));
       data['ai-kurzus-v1']??=prog;
       validate(data);download('skolix-teljes.json',JSON.stringify({format,data}));
     }catch{$('#restoreMsg').textContent='Ellenőrizd a helyi adatokat, a mentés sikertelen.'}
   };
   $('#importAll').onchange=async e=>{
     const f=e.target.files[0];if(!f)return;e.target.value='';
     try{
       if(f.size>10000000)throw Error();
       const pack=JSON.parse(await f.text());
       if(pack.format!==format)throw Error();
       validate(pack.data);
       if(!confirm('A teljes visszaállítás lecseréli az itteni haladást és a jegyzeteket is. Elmentetted őket?'))return;
       const old=keys.map(k=>[k,localStorage.getItem(k)]);
       try{
         for(const k of keys)localStorage.removeItem(k);
         for(const [k,v] of Object.entries(pack.data))localStorage.setItem(k,JSON.stringify(v));
       }catch(err){
         for(const k of keys)localStorage.removeItem(k);
         for(const [k,v] of old)if(v!==null)localStorage.setItem(k,v);
         throw err;
       }
       location.reload();
     }catch{$('#restoreMsg').textContent='A visszaállítás sikertelen. Ellenőrizd a fájlt és a tárhelyet.'}
   };
 }
 const groups=()=>AK.kurzusok.map(k=>items.filter(x=>x.k===k));
 function plan(){
   const sets=groups();
   const weak=items.filter(x=>prog.quiz[x.id]?.b===0);
   const choices=[...weak,...sets.map(g=>g.find(x=>!prog.done[x.id])).filter(Boolean)].slice(0,5);
   main.insertAdjacentHTML('beforeend',panel('Mai ötös','<p>Először a legutóbb elrontott kérdések, utána a következő befejezetlen leckék.</p><div id="queue">'+choices.map(x=>link(x)).join('')+'</div><button class="answer" id="assess">Gyors szintfelmérés · 5 kérdés</button><div id="probe"></div>')+
     panel('Tudástérkép','<p>Helyes válaszok aránya az eddigi próbákból. A szürke mező még mérésre vár.</p><div class="heat">'+sets.map(g=>{
       const qs=g.map(x=>prog.quiz[x.id]).filter(Boolean);
       const n=qs.reduce((s,q)=>s+q.n,0),pct=n?Math.round(100*qs.reduce((s,q)=>s+q.ok,0)/n):0;
       const x=g.find(t=>prog.quiz[t.id]?.b===0)||g.find(t=>!prog.done[t.id])||g[0];
       return '<a href="#/l/'+esc(x.id)+'" class="'+(!n?'blank':pct>=80?'high':pct>=50?'mid':'low')+'">'+esc(x.k.cim)+'<b>'+(n?pct+'%':'—')+'</b></a>';
     }).join('')+'</div>'));
   $('#assess').onclick=()=>{
     const mistakes=[],box=$('#probe');
     let i=0;
     function ask(){
       if(i===5){
         box.textContent=(5-mistakes.length)+' / 5 · '+(mistakes.length?'A terv elejére tettük az ismétlendő leckéket.':'Minden válasz helyes.');
         $('#queue').innerHTML=[...new Set([...mistakes,...choices])].slice(0,5).map(x=>link(x)).join('');
         return;
       }
       const g=sets[Math.floor(i*sets.length/5)],x=g[Math.floor(Math.random()*g.length)],q=x.l.q;
       const offset=Math.floor(Math.random()*q.v.length);
       box.innerHTML='<h3>'+(i+1)+' / 5 · '+esc(q.k)+'</h3>'+q.v.map((_,j)=>'<button class="answer" data-j="'+((j+offset)%q.v.length)+'">'+esc(q.v[(j+offset)%q.v.length])+'</button>').join('');
       for(const b of box.querySelectorAll('button'))b.onclick=()=>{
         const ok=+b.dataset.j===q.h;
         if(!ok)mistakes.push(x);
         box.innerHTML='<p>'+ (ok?'Helyes. ':'Ismételd át. ')+esc(q.m)+'</p><button class="answer">Tovább</button>';
         i++;box.querySelector('button').onclick=ask;box.querySelector('button').focus();
       };
       box.querySelector('button').focus();
     }
     ask();
   };
 }
 function open(id){
   if(!Object.hasOwn(views,id))id='plan';
   document.title=views[id]+' — SKOLIX';
   main.innerHTML='<div class="eyebrow">SKOLIX / 2.5</div><h1>'+esc(views[id])+'</h1>'+nav();
   ({plan,work,shelf})[id]();
 }
 return {nav,open,context,backup};
};
