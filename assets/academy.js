'use strict';
window.Skolix=function({KS,main,esc,card,prog,key,kdone,streak,total,doneCount,dueList,toast,ymd}){
 const $=s=>document.querySelector(s);
 const pages=[['','Kezdőlap','building'],['learn','Tanulás','book'],['labs','Labor','gear'],['atlas','Térkép','net'],['profile','Profil','person']];
 const more=[['stories','DunaTel','phone'],['quest','Kihívás','target'],['exams','Vizsga','check'],['library','Szótár','search']];
 const items=KS.flatMap(k=>k.leckek.map(l=>({k,l,id:key(k,l)})));
 const link=(x,title=x.l.cim)=>'<a class="jump" href="#/l/'+esc(x.id)+'">'+esc(title)+' →</a>';
 const panel=(name,body)=>'<section class="pane"><h2>'+esc(name)+'</h2>'+body+'</section>';
 const icon=(name,size=2)=>PX.svg(name,'u',size);
 const normalize=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 function daily(){
   const index=Math.floor(Date.parse(ymd(new Date()))/86400000)%items.length;
   return items[index];
 }
 const noteKey='skolix-notes-v1';
 function readNotes(){try{return JSON.parse(localStorage.getItem(noteKey))||{}}catch{return {}}}
 function nav(page){
   $('#dock').innerHTML=pages.map(([id,name,ic])=>'<a href="#/'+id+'" '+(id===(page==='l'?'learn':page)?'aria-current="page"':'')+'>'+icon(ic)+esc(name)+'</a>').join('');
 }
 function shortcuts(){
   return '<nav class="quick" aria-label="Gyakorlás">'+more.map(([id,title,ic])=>'<a href="#/'+id+'">'+icon(ic)+'<b>'+esc(title)+'</b></a>').join('')+'</nav>';
 }
 function search(list,render,label){
   main.insertAdjacentHTML('beforeend','<label class="filter">'+esc(label)+'<input type="search" id="filter" placeholder="Például memória, SQL vagy SAP"></label><p role="status" id="matches"></p><div id="results"></div>');
   function update(){
     const q=normalize($('#filter').value.trim());
     const hits=list.filter(x=>normalize(x.text).includes(q));
     $('#matches').textContent=hits.length+' találat';
     $('#results').innerHTML=hits.map(render).join('');
   }
   $('#filter').oninput=update;update();
 }
 function learn(){
   search(KS.map(k=>({k,text:[k.cim,k.leiras,...k.leckek.map(l=>l.cim)].join(' ')})),({k})=>{
     const q=normalize($('#filter').value.trim());
     const found=k.leckek.filter(l=>normalize(l.cim).includes(q));
     return '<details class="pane" '+(q?'open':'')+'><summary>'+icon(PX.courseIcon(k))+' '+esc(k.cim)+' <small>'+kdone(k)+' / '+k.leckek.length+'</small></summary><p>'+esc(k.leiras)+'</p>'+(found.length?found:k.leckek).map(l=>link({id:key(k,l),l},(prog.done[key(k,l)]?'✓ ':'')+l.cim)).join('')+'</details>';
   },'Keresés a kurzusok és leckék között');
 }
 function atlas(){
   const paths=AK.utak;
   main.insertAdjacentHTML('beforeend','<p>Válassz városrészt. Az arany talapzat a bejárt kurzusokat jelöli.</p><div class="districts">'+paths.map((u,i)=>'<button data-path="'+i+'">'+esc(u.cim)+'</button>').join('')+'</div><div id="city"></div>');
   function render(i){
     const u=paths[i],ks=u.k.map(id=>KS.find(k=>k.id===id)).filter(Boolean);
     main.querySelectorAll('[data-path]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.path===i)));
     $('#city').innerHTML='<p>'+esc(u.leiras)+'</p><div class="town">'+ks.map((k,j)=>{
       const d=kdone(k),l=k.leckek.find(l=>!prog.done[key(k,l)])||k.leckek[0];
       return '<a href="#/l/'+esc(key(k,l))+'">'+PX.island(PX.courseIcon(k),PX.kindOfCourse(k),d===k.leckek.length?'target':'plain')+'<b>'+(j+1)+'. '+esc(k.cim)+'</b><small>'+d+' / '+k.leckek.length+'</small></a>';
     }).join('')+'</div>';
   }
   main.querySelectorAll('[data-path]').forEach(b=>b.onclick=()=>render(+b.dataset.path));render(0);
 }
 function profile(){
   const notes=readNotes(),completed=KS.filter(k=>kdone(k)===k.leckek.length);
   const points=doneCount()*10+items.filter(x=>prog.quiz[x.id]?.ok>0).length*5;
   const weak=items.filter(x=>prog.quiz[x.id]?.b===0);
   main.insertAdjacentHTML('beforeend',panel('Tanulási napló','<p>'+points+' XP · '+(Math.floor(points/100)+1)+'. szint · '+streak()+' napos sorozat</p><p>Leckénként 10 XP, az első helyes kvízválaszért további 5 XP jár.</p><progress value="'+doneCount()+'" max="'+total()+'"></progress> '+doneCount()+' / '+total()+' lecke<a class="jump" href="#/ismetles">Esedékes ismétlés · '+dueList().length+'</a><a class="jump" href="#/quest">Mai kihívás →</a>')+
   panel('Jelvények',completed.map(k=>'<p>★ '+esc(k.cim)+'</p>').join('')||'Az első teljes kurzus után itt jelenik meg a jelvényed.')+
   panel('Gyakorold újra',weak.map(x=>link(x)).join('')||'Nincs hibásan megválaszolt lecke.')+
   panel('Könyvjelzők',items.filter(x=>prog.bm[x.id]).map(x=>link(x)).join('')||'A csillaggal menthetsz leckéket.')+
   panel('Saját jegyzetek',items.filter(x=>typeof notes[x.id]==='string').map(x=>link(x)+'<p class="memo">'+esc(notes[x.id])+'</p>').join('')||'A leckék alatt írhatsz jegyzeteket.'));
   const monday=new Date();
   monday.setDate(monday.getDate()-(monday.getDay()+6)%7);
   const active=new Set(prog.days.filter(day=>day>=ymd(monday)&&day<=ymd(new Date()))).size;
   main.insertAdjacentHTML('beforeend',panel('Heti cél','<label>Tanulási napok hétfőtől vasárnapig <select id="target">'+[1,2,3,4,5,6,7].map(n=>'<option>'+n+'</option>').join('')+'</select></label><p role="status" id="week"></p>'));
   const target=$('#target');
   target.value='3';
   try{const saved=localStorage.getItem('skolix-week-v1');if(/^[1-7]$/.test(saved))target.value=saved}catch{}
   function week(){
     const left=Number(target.value)-active;
     $('#week').textContent=active+' aktív nap ezen a héten. '+(left>0?'Még '+left+' nap a célodig.':'A heti célod teljesült!');
   }
   week();
   target.onchange=()=>{week();try{localStorage.setItem('skolix-week-v1',target.value)}catch{toast('A heti célt nem sikerült menteni.')}};
   if('serviceWorker' in navigator && window.isSecureContext){
     main.insertAdjacentHTML('beforeend',panel('Offline tanulás','<p>A teljes tananyagot ezen az eszközön tárolhatod. A jegyzetek külön, csak ebben a böngészőben maradnak.</p><button class="answer" id="offline">Tananyag letöltése</button><p role="status" id="network"></p>'));
     const button=$('#offline'),status=$('#network');
     const scope=new URL('./',location.href).href;
     function show(active){
       button.textContent=active?'Offline másolat törlése':'Tananyag letöltése';
       status.textContent=active?'A tananyag offline is elérhető.':'';
       button.disabled=false;
     }
     button.disabled=true;
     navigator.serviceWorker.getRegistration(scope).then(reg=>show(reg?.scope===scope&&!!reg.active)).catch(()=>show(false));
     button.onclick=async()=>{
       button.disabled=true;
       try{
         const reg=await navigator.serviceWorker.getRegistration(scope);
         if(reg?.scope===scope&&reg.active){
           await reg.unregister();
           for(const name of await caches.keys())if(name.startsWith('skolix:'+scope+':'))await caches.delete(name);
           show(false);status.textContent='Másolat törölve. A haladásod megmaradt.';
         }else{
           status.textContent='Letöltés folyamatban…';
           const fresh=await navigator.serviceWorker.register('./sw.js',{scope});
           const worker=fresh.installing||fresh.waiting||fresh.active;
           await new Promise((resolve,reject)=>{
             function check(){if(worker.state==='activated')resolve();if(worker.state==='redundant')reject()}
             worker.addEventListener('statechange',check);check();
           });
           show(true);
         }
       }catch{button.disabled=false;status.textContent='A művelet sikertelen. Ellenőrizd a tárhelyet és a kapcsolatot.'}
     };
   }
 }
 const terms=[
 ['Agent','Szoftver, amely egy célhoz lépéseket választ, eszközt hívhat, és az eredmény szerint folytatja.','agent'],
 ['LLM','Nagy nyelvi modell. A kapott szöveg és a tanult minták alapján becsüli a következő token eloszlását.','llm'],
 ['Token','A szöveg egy feldolgozási egysége. Lehet szórész vagy akár egyetlen írásjel.','llm'],
 ['RAG','A rendszer a válasz előtt releváns részleteket keres, majd ezeket a modell bemenetéhez adja.','rag'],
 ['MCP','Szabványos kapcsolat egy AI-alkalmazás és eszközöket vagy adatokat kínáló szerverek között.','mcp'],
 ['API','Szoftverek közti megállapodás a műveletekről és az üzenetek formájáról.','api'],
 ['SQL','Relációs adatok lekérdezésére és kezelésére szolgáló nyelv.','sql-gyakorlat'],
 ['ERP','A vállalat folyamatait közös adatokra építő rendszer.','erp'],
 ['SAP FI','A pénzügyi számvitel területe az SAP rendszerben.','sap-fico'],
 ['CO','A vállalati költségek és teljesítmény belső elemzése az SAP-ban.','sap-fico'],
 ['MLOps','A modellek tanítását, kiadását és felügyeletét összekapcsoló gyakorlatok.','mlops'],
 ['A/B teszt','Két változat hatásának összevetése véletlenszerűen kialakított csoportokon.','ab-teszt'],
 ['Késleltetés','A kérés és a válasz közötti idő. A ritka lassú válaszokat az átlag elfedheti.','rendszer'],
 ['Kontextusablak','Az egy modellhívásban kezelhető tokenek kerete. A válaszra is helyet kell hagyni.','agent'],
 ['Embedding','Szöveg vagy más objektum számszerű vektora, amelyben hasonlóságot mérhetünk.','llm']
 ];
 function library(){
   const rows=terms.map(([name,def,k])=>({name,def,text:name+' '+def,x:items.find(x=>x.k.id===k)}));
   search(rows.concat(items.map(x=>({name:x.l.cim,def:x.l.o,text:x.l.cim+' '+x.l.o,x}))),v=>panel(v.name,'<p>'+esc(v.def)+'</p>'+(v.x?link(v.x,'Kapcsolódó lecke'):'')),'Fogalmak és lecke-összefoglalók');
 }
 function challenge(exam){
   const pool=exam?items.slice():[daily()];
   if(exam)for(let i=pool.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
   const run=pool.filter(x=>x.l.q).slice(0,10),wrong=[];
   let i=0;
   main.insertAdjacentHTML('beforeend','<div id="exam"></div>');
   const host=$('#exam');
   function paint(){
     if(i===run.length){
       host.innerHTML=panel('Eredmény','<p>'+ (i-wrong.length)+' / '+i+' helyes válasz</p>'+wrong.map(x=>link(x)).join('')+(exam&&!wrong.length?'<p>SKOLIX · Sikeres gyakorlóvizsga · '+ymd(new Date())+'</p><button id="print">Emléklap nyomtatása</button>':'')+'<a class="jump" href="#/learn">Tovább a leckékhez</a>');
       if($('#print'))$('#print').onclick=()=>window.print();return;
     }
     const x=run[i],q=x.l.q;
     const order=q.v.map((_,j)=>j);
     for(let j=order.length-1;j>0;j--){let t=Math.floor(Math.random()*(j+1));[order[j],order[t]]=[order[t],order[j]]}
     host.innerHTML=panel((i+1)+' / '+run.length+' · '+x.k.cim,'<p>'+esc(q.k)+'</p>'+order.map(j=>'<button class="answer" data-j="'+j+'">'+esc(q.v[j])+'</button>').join('')+'<div role="status"></div>');
     host.querySelectorAll('button').forEach(b=>b.onclick=()=>{
       const ok=+b.dataset.j===q.h;
       if(!ok)wrong.push(x);
       host.querySelectorAll('button').forEach(btn=>{btn.disabled=true;if(+btn.dataset.j===q.h)btn.classList.add('right')});
       host.querySelector('[role=status]').innerHTML='<p>'+(ok?'Helyes. ':'Gondold át újra. ')+esc(q.m)+'</p><button id="advance">'+(++i===run.length?'Eredmény':'Következő')+'</button>';
       $('#advance').onclick=paint;$('#advance').focus();
     });
   }
   paint();
 }
 function tools(k,l){
   const id=key(k,l),host=$('#player'),stage=host.querySelector('.stage'),board=stage.querySelector('.board');
   host.querySelector('.scenehead').insertAdjacentHTML('beforeend','<button id="zoom" aria-label="Ábra nagyítása">1×</button><button id="focusmode" aria-pressed="false">Fókusz</button>');
   let size=1;
   $('#zoom').onclick=()=>{size=size===1?1.5:size===1.5?2:1;board.style.width=size*100+'%';board.style.maxWidth=size===1?'':'none';$('#zoom').textContent=size+'×';stage.scrollLeft=(stage.scrollWidth-stage.clientWidth)/2};
   $('#focusmode').onclick=()=>{const on=document.body.classList.toggle('cinema');$('#focusmode').setAttribute('aria-pressed',String(on));$('#focusmode').textContent=on?'Bezárás':'Fókusz';if(on)host.scrollTop=0;
     for(let el=host;el!==document.body;el=el.parentElement){
       for(const sibling of el.parentElement.children)if(sibling!==el)sibling.inert=on;
     }
     $('#focusmode').focus({preventScroll:true})};
   host.insertAdjacentHTML('afterend','<details class="pane helper"><summary>'+icon('robot')+' Perzival · Magyarázat és jegyzet</summary><div class="districts">'+['Röviden','Működés','Kapcsolatok','Gyakorlat'].map((t,i)=>'<button data-view="'+i+'">'+t+'</button>').join('')+'</div><div id="explain"></div><label>Saját jegyzet<textarea maxlength="3000" id="memo" rows="3"></textarea></label><small id="saveNote" role="status">Csak ezen a böngészőn belül, a haladásfájltól külön.</small></details>');
   function explain(i){
     const exp=$('#explain');
     const names=new Map(l.n.map(n=>[n[0],n[1]]));
     const transfers=l.s.flatMap((step,j)=>(step.go||[]).map(([a,b,label])=>'<p><b>'+(j+1)+'. '+esc(names.get(a))+' → '+esc(names.get(b))+'</b> · '+esc(label)+'</p>')).join('');
     const lab=(k.id==='dunatel'?AK.dunaCases[k.leckek.indexOf(l)]?.[5]:null)||({'agent':'agent','llm':'token','mcp':'mcp','rag':'rag','api':'api','adatbazis':'sql','sql-gyakorlat':'sql','sap-mm-sd':'sap','felho':'cloud','rendszer':'system','adatmernok':'automation'})[k.id];
     const practice='<p>'+esc(l.q.k)+'</p><details><summary>Megoldás</summary><p><b>'+esc(l.q.v[l.q.h])+'</b></p>'+esc(l.q.m)+'</details><a class="jump" href="#/labs'+(lab?'/'+esc(lab):'')+'">'+(lab?'Kapcsolódó labor':'Laborok')+' →</a>';
     exp.innerHTML=[l.r.map(t=>'<p>'+esc(t)+'</p>').join(''),l.s.map((s,j)=>'<p><b>'+(j+1)+'. '+esc(s.c)+'</b> '+esc(s.t)+'</p>').join(''),transfers||l.n.map(n=>'<p><b>'+esc(n[1])+'</b> '+esc(n[2])+'</p>').join(''),practice][i];
     main.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.view===i)));
   }
   main.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>explain(+b.dataset.view));
   $('.helper').ontoggle=()=>{if($('.helper')?.open&&!$('#explain').textContent)explain(0)};
   const memo=$('#memo');memo.value=readNotes()[id]||'';
   memo.oninput=()=>{try{const notes=readNotes();if(memo.value.trim())notes[id]=memo.value;else delete notes[id];localStorage.setItem(noteKey,JSON.stringify(notes));$('#saveNote').textContent='Helyben mentve, a haladásfájltól külön.'}catch{$('#saveNote').textContent='A jegyzet mentése sikertelen.'}};
 }
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('cinema'))$('#focusmode').click()});
 const routes={learn,atlas,profile,library,quest:()=>challenge(false),exams:()=>challenge(true),labs:p=>window.SkolixLabs(main,esc,p[1]),stories:()=>window.SkolixStories(main,esc,items,link)};
 function open(p){
   const title=pages.concat(more).find(x=>x[0]===p[0])[1];
   document.title=title+' — SKOLIX';
   main.innerHTML='<div class="eyebrow">SKOLIX / AKADÉMIA</div><h1>'+esc(title)+'</h1>'+shortcuts();
   routes[p[0]](p);
 }
 return {nav,tools,shortcuts,open,has:id=>Object.hasOwn(routes,id)};
};
