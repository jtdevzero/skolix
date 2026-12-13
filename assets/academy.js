'use strict';
window.Skolix=function({KS,main,esc,card,prog,key,kdone,streak,total,doneCount,dueList,toast,ymd}){
 const $=s=>document.querySelector(s);
 const pages=[['','Kezdőlap','building'],['learn','Tanulás','book'],['labs','Labor','gear'],['world','Világ','net'],['profile','Profil','person']];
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
   const index=list.map(x=>normalize(x.text));
   function update(){
     const q=normalize($('#filter').value.trim());
     const hits=list.filter((_,i)=>index[i].includes(q));
     $('#matches').textContent=hits.length+' találat';
     const output=$('#results');
     output.replaceChildren();
     let start=0;
     function append(){
       const page=hits.slice(start,start+18);
       output.insertAdjacentHTML('beforeend',page.map(render).join(''));
       start+=page.length;
       if(start<hits.length){
         const more=document.createElement('button');
         more.className='answer';more.id='moreResults';
         more.textContent='További találatok · '+(hits.length-start);
         more.onclick=()=>{
           const previous=more.previousElementSibling;
           more.remove();append();
           const first=previous.nextElementSibling;
           first.tabIndex=-1;first.focus();
         };
         output.append(more);
       }
     }
     append();
     if(!hits.length)output.textContent='Próbálj rövidebb keresőkifejezést.';
   }
   $('#filter').oninput=update;update();
 }
 function learn(){
   search(KS.map(k=>({k,text:[k.cim,k.leiras,...k.leckek.map(l=>l.cim)].join(' ')})),({k})=>{
     const q=normalize($('#filter').value.trim());
     const found=k.leckek.filter(l=>normalize(l.cim).includes(q));
     return '<details class="pane course45" '+(q?'open':'')+'><summary>'+Finish.cover(k)+'<span>'+esc(k.cim)+'<small>'+kdone(k)+' / '+k.leckek.length+' lecke</small></span></summary><p>'+esc(k.leiras)+'</p>'+(found.length?found:k.leckek).map(l=>link({id:key(k,l),l},(prog.done[key(k,l)]?'✓ ':'')+l.cim)).join('')+'<a class="jump" href="#/exams/'+esc(k.id)+'">Kurzusvizsga →</a></details>';
   },'Keresés a kurzusok és leckék között');
   main.querySelector('#results').insertAdjacentHTML('beforebegin','<nav class="tools5"><a href="#/muhely">Keresés a magyarázatokban és jegyzetekben →</a></nav>');
 }
 const campus=window.SkolixCampus({main,items,prog,esc,link,toast,dueList});
 function atlas(p){
   const paths=AK.utak;
   main.insertAdjacentHTML('beforeend',campus.menu()+'<section class="campus citymap">'+campus.city()+'</section><p>Válassz városrészt. Az arany talapzat a bejárt kurzusokat jelöli.</p><div class="districts">'+paths.map((u,i)=>'<button data-path="'+i+'">'+esc(u.cim)+'</button>').join('')+'</div><div id="city"></div>');
   const map=$('.citymap');
   map.insertAdjacentHTML('beforebegin','<button class="mapScale" aria-pressed="false">Térkép nagyítása</button>');
   $('.mapScale').onclick=e=>{
     const large=map.classList.toggle('large');
     e.currentTarget.setAttribute('aria-pressed',String(large));
     e.currentTarget.textContent=large?'Eredeti méret':'Térkép nagyítása';
     map.scrollLeft=(map.scrollWidth-map.clientWidth)/2;
   };
   function render(i){
     const u=paths[i],ks=u.k.map(id=>KS.find(k=>k.id===id)).filter(Boolean);
     main.querySelectorAll('[data-path]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.path===i)));
     const next=ks.find(k=>kdone(k)<k.leckek.length);
     const due=next?.leckek.find(l=>!prog.done[key(next,l)]);
     const count=ks.reduce((n,k)=>n+kdone(k),0),max=ks.reduce((n,k)=>n+k.leckek.length,0);
     $('#city').innerHTML='<section class="pane trail"><p>'+esc(u.leiras)+'</p><progress aria-label="Útvonal teljesítése" value="'+count+'" max="'+max+'"></progress><b>'+count+' / '+max+' lecke</b>'+(next?link({id:key(next,due)},'Következő · '+due.cim):'<b> Végigjártad az útvonalat!</b>')+'</section><div class="town">'+ks.map((k,j)=>{
       const d=kdone(k),l=k.leckek.find(l=>!prog.done[key(k,l)])||k.leckek[0];
       return '<a '+(k===next?'aria-current="step" ':'')+'href="#/l/'+esc(key(k,l))+'">'+PX.island(PX.courseIcon(k),PX.kindOfCourse(k),d===k.leckek.length?'target':'plain')+'<b>'+(j+1)+'. '+esc(k.cim)+'</b><small>'+d+' / '+k.leckek.length+'</small></a>';
     }).join('')+'</div>';
     const town=$('.town');
     function roads(){
       if(!town.isConnected){observer.disconnect();return}
       const bounds=town.getBoundingClientRect();
       const points=[...town.querySelectorAll('a .island')].map(el=>{
         const r=el.getBoundingClientRect();
         return [r.left-bounds.left+r.width/2,r.top-bounds.top+r.height*.66];
       });
       const d=points.map(([x,y],j)=>{
         if(!j)return 'M'+x+' '+y;
         const [a,b]=points[j-1],mid=(a+x)/2;
         return ' L'+mid+' '+b+' V'+y+' H'+x;
       }).join('');
       town.querySelector('.roads')?.remove();
       town.insertAdjacentHTML('afterbegin','<svg class="roads" aria-hidden="true"><path d="'+esc(d)+'" stroke="#64748b" stroke-width="10"/><path d="'+esc(d)+'" stroke="#f8fafc" stroke-width="2" stroke-dasharray="6 6"/></svg>');
     }
     const observer=new ResizeObserver(roads);observer.observe(town);
     roads();
   }
   main.querySelectorAll('[data-path]').forEach(b=>b.onclick=()=>render(+b.dataset.path));render(Math.max(0,paths.findIndex(r=>r.id===(p[1]||campus.selected().id))));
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
   main.insertAdjacentHTML('beforeend',panel('Jegyzetek átvitele','<p>A jegyzetfájl külön menthető. Betöltéskor a meglévő jegyzetek megmaradnak.</p><button class="answer" id="notesOut">Jegyzetek mentése</button><button class="answer" id="notesIn">Jegyzetek betöltése</button><input id="noteFile" type="file" accept=".json" hidden>'));
   $('#notesOut').onclick=()=>{
     const url=URL.createObjectURL(new Blob([JSON.stringify({format:noteKey,notes:readNotes()})],{type:'application/json'}));
     const a=document.createElement('a');a.href=url;a.download='skolix-jegyzetek-'+ymd(new Date())+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
   };
   $('#notesIn').onclick=()=>$('#noteFile').click();
   $('#noteFile').onchange=async e=>{
     const file=e.target.files[0];if(!file)return;
     try{
       if(file.size>5000000)throw Error();
       const data=JSON.parse(await file.text());
       if(data?.format!==noteKey||!data.notes||typeof data.notes!=='object'||Array.isArray(data.notes))throw Error();
       const merged=readNotes();let added=0,skipped=0;
       for(const {id} of items){
         const note=data.notes[id];
         if(note===undefined)continue;
         if(merged[id]||typeof note!=='string'||!note.trim()||note.length>3000){skipped++;continue}
         merged[id]=note;added++;
       }
       localStorage.setItem(noteKey,JSON.stringify(merged));
       if(e.target.isConnected)open(['profile']);
       toast(added+' jegyzet betöltve, '+skipped+' kihagyva.');
     }catch{toast('Nem sikerült betölteni a jegyzeteket. Ellenőrizd a fájlt és a tárhelyet.')}
     e.target.value='';
   };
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
 ['Precizitás','Az összes pozitív jelzésből a helyesek aránya. Tíz jelzésből nyolc helyes esetén 80%.','muhely-1'],
 ['Visszahívás','A tényleges pozitív esetek mekkora részét sikerült megtalálni. A kihagyott esetek a nevezőben szerepelnek.','muhely-6'],
 ['Költésbontás','Az összeg változását egységdíj- és mennyiségváltozásra bontjuk. A két rész összege egyezzen a teljes eltéréssel.','muhely-22'],
 ['Egységfedezet','Az egységár és az egy egységre jutó változó költség különbsége.','koltseg'],
 ['Köteg','Egyszerre feldolgozott elemek csoportja. A maradék is külön futást igényelhet.','muhely-3'],
 ['Ellenőrzőpont','A már biztosan feldolgozott adatok határa. Innen folytatható a megszakított munka.','muhely-16'],
 ['Idempotencia','Ugyanazt a műveletet megismételve a kívánt végállapot ugyanaz marad.','muhely-36'],
 ['LEFT JOIN','A bal oldal minden sorát megtartó illesztés. Több jobb oldali pár esetén egy bal sor többször is megjelenhet.','muhely-14'],
 ['NULL','Adatbázisban hiányzó vagy ismeretlen érték jelölése. A nulla ismert számérték.','muhely-15'],
 ['Generátor','Pythonban sorban adja a következő elemeket. Kimerülés után egy újabb bejáráshoz új példány kell.','muhely-11'],
 ['Egyedi kulcs','Olyan mező vagy mezőcsoport, amely megkülönbözteti a rekordokat.','muhely-10'],
 ['Perceptron','A bemenetek súlyozott összegéhez eltolást ad, majd küszöbbel dönt. A műhelyben egyetlen kétbemenetű egység tanítható.','llm'],
 ['Törzsadat','Több folyamatban közösen használt alapadat, például egy termék azonosítója és mértékegysége.','sap-alapok'],
 ['Kontrollösszeg','Az eredményt egy függetlenül ismert összeggel vetjük össze. Két egymást kiegyenlítő hiba így rejtve maradhat.','riport-adat'],
 ['Százalékpont','Két százalékos arány különbségének egysége. Húszról huszonöt százalékra öt százalékpont a növekedés.','ab-teszt'],
 ['Mintaeltolódás','Az éles adatok összetétele eltér a vizsgált mintáétól. Egy korábbi teszt eredménye ilyenkor kevésbé lehet jellemző.','ai-teszt'],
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
   const rows=orbit.glossary().concat(terms).map(([name,def,k])=>({name,def,text:name+' '+def,x:items.find(x=>x.k.id===k)}));
   search(rows.concat(items.map(x=>({name:x.l.cim,def:x.l.o,text:x.l.cim+' '+x.l.o,x}))),v=>panel(v.name,'<p>'+esc(v.def)+'</p>'+(v.x?link(v.x,'Kapcsolódó lecke'):'')),'Fogalmak és lecke-összefoglalók');
 }
 function challenge(exam,courseId){
   const course=KS.find(k=>k.id===courseId);
   if(exam&&courseId!=='javitas'){
     main.insertAdjacentHTML('beforeend','<label class="filter">Vizsga témája<select id="subject"><option value="">Vegyes · 10 kérdés</option>'+KS.map(k=>'<option value="'+esc(k.id)+'">'+esc(k.cim)+' · '+k.leckek.length+' kérdés</option>').join('')+'</select></label>');
     $('#subject').value=course?.id||'';
     $('#subject').onchange=e=>location.hash='/exams/'+e.target.value;
   }
   const repairs=courseId==='javitas';
   const pool=exam?items.filter(x=>!course||x.k===course):[daily()];
   const pending=Mastery.pending();
   if(exam)for(let i=pool.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
   let run=repairs?pool.filter(x=>pending[x.id]).flatMap(x=>[0,1,2].filter(j=>pending[x.id]&(1<<j)).map(j=>({...x,j}))).slice(0,10):pool.slice(0,course?pool.length:10);
   let wrong=[],retry=false;
   if(!run.length){main.insertAdjacentHTML('beforeend',panel('Nincs javítandó válasz','<a class="jump" href="#/learn">Leckék megnyitása →</a>'));return}
   let i=0;
   main.insertAdjacentHTML('beforeend','<div id="exam"></div>');
   const host=$('#exam');
   function paint(){
     if(i===run.length){
       host.innerHTML=panel('Eredmény','<p>'+ (i-wrong.length)+' / '+i+' helyes válasz</p>'+wrong.map(x=>link(x)).join('')+(wrong.length?'<button class="answer" id="retry">Csak a hibás kérdések újra ('+wrong.length+')</button>':'')+(exam&&!repairs&&!retry&&!wrong.length?Finish.certificate(course,i,ymd(new Date()),esc):'')+'<a class="jump" href="#/learn">Tovább a leckékhez</a>');
       if($('#retry'))$('#retry').onclick=()=>{run=wrong;wrong=[];i=0;retry=true;paint()};
       if(repairs)host.insertAdjacentHTML('beforeend','<button class="answer" id="again45">Frissített javítólista</button>');
       if($('#again45'))$('#again45').onclick=()=>open(['javitas']);
       if($('#save45'))$('#save45').onclick=Finish.download;
       if($('#print'))$('#print').onclick=()=>window.print();return;
     }
     const x=run[i],q=repairs?Mastery.questions(x.k,x.l)[x.j]:x.l.q;
     const order=Mastery.shuffled(q);
     host.innerHTML=panel((i+1)+' / '+run.length+' · '+x.k.cim,'<p>'+esc(q.k)+'</p>'+order.map(j=>'<button class="answer" data-j="'+j+'">'+esc(q.v[j])+'</button>').join('')+'<div role="status"></div>');
     host.querySelectorAll('button').forEach(b=>b.onclick=()=>{
       const ok=+b.dataset.j===q.h;
       if(!Mastery.record(x.id,x.j||0,ok))toast('A javítási lista nem menthető.');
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
   $('#zoom').onclick=()=>{size=size===1?1.5:size===1.5?2:1;stage.classList.toggle('wide5',size>1);stage.tabIndex=size>1?0:-1;board.style.width=size*100+'%';board.style.maxWidth=size===1?'':'none';$('#zoom').textContent=size+'×';stage.scrollLeft=(stage.scrollWidth-stage.clientWidth)/2};
   $('#focusmode').onclick=()=>{const on=document.body.classList.toggle('cinema');$('#focusmode').setAttribute('aria-pressed',String(on));$('#focusmode').textContent=on?'Bezárás':'Fókusz';if(on)host.scrollTop=0;
     for(let el=host;el!==document.body;el=el.parentElement){
       for(const sibling of el.parentElement.children)if(sibling!==el)sibling.inert=on;
     }
     if(on&&document.fullscreenEnabled&&host.requestFullscreen)host.requestFullscreen().then(()=>{if(!document.body.classList.contains('cinema')&&document.fullscreenElement===host)return document.exitFullscreen()}).catch(()=>{});
     if(!on&&document.fullscreenElement===host)document.exitFullscreen().catch(()=>{});
     $('#focusmode').focus({preventScroll:true})};
   host.insertAdjacentHTML('afterend','<details class="pane helper"><summary>'+icon('robot')+' Perzival · Magyarázat és jegyzet</summary><div class="districts">'+['Röviden','Működés','Kapcsolatok','Gyakorlat'].map((t,i)=>'<button data-view="'+i+'">'+t+'</button>').join('')+'</div><div id="explain"></div><label>Saját jegyzet<textarea maxlength="3000" id="memo" rows="3"></textarea></label><small id="saveNote" role="status">Csak ezen a böngészőn belül, a haladásfájltól külön.</small></details>');
   studio.context(k,l);
   window.Lens(k,l,esc,host);
   host.insertAdjacentHTML('afterend',orbit.related(k));
   function explain(i){
     const exp=$('#explain');
     const names=new Map(l.n.map(n=>[n[0],n[1]]));
     const transfers=l.s.flatMap((step,j)=>(step.go||[]).map(([a,b,label])=>'<p><b>'+(j+1)+'. '+esc(names.get(a))+' → '+esc(names.get(b))+'</b> · '+esc(label)+'</p>')).join('');
     const lab=(k.id==='dunatel'?AK.dunaCases[k.leckek.indexOf(l)]?.[5]:null)||({'agent':'agent','llm':'token','mcp':'mcp','rag':'rag','api':'api','adatbazis':'sql','sql-gyakorlat':'sql','sap-mm-sd':'sap','felho':'cloud','rendszer':'system','adatmernok':'automation'})[k.id];
     const practice='<p>'+esc(l.q.k)+'</p><details><summary>Megoldás</summary><p><b>'+esc(l.q.v[l.q.h])+'</b></p>'+esc(l.q.m)+'</details><a class="jump" href="#/'+(k.id.startsWith('riport-')?'riport':'labs')+(lab?'/'+esc(lab):'')+'">'+(k.id.startsWith('riport-')?'Riportműhely':lab?'Kapcsolódó labor':'Laborok')+' →</a>';
     exp.innerHTML=[l.r.map(t=>'<p>'+esc(t)+'</p>').join(''),l.s.map((s,j)=>'<p><b>'+(j+1)+'. '+esc(s.c)+'</b> '+esc(s.t)+'</p>').join(''),transfers||l.n.map(n=>'<p><b>'+esc(n[1])+'</b> '+esc(n[2])+'</p>').join(''),practice][i];
     main.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.view===i)));
   }
   main.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>explain(+b.dataset.view));
   $('.helper').ontoggle=()=>{if($('.helper')?.open&&!$('#explain').textContent)explain(0)};
   const memo=$('#memo');memo.value=readNotes()[id]||'';
   memo.oninput=()=>{try{const notes=readNotes();if(memo.value.trim())notes[id]=memo.value;else delete notes[id];localStorage.setItem(noteKey,JSON.stringify(notes));$('#saveNote').textContent='Helyben mentve, a haladásfájltól külön.'}catch{$('#saveNote').textContent='A jegyzet mentése sikertelen.'}};
 }
 document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&document.body.classList.contains('cinema'))$('#focusmode')?.click()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('cinema'))$('#focusmode').click()});
 const orbit=window.Orbit({main,items,prog,esc,link});
 const universe=window.Universe({main,items,prog,esc,link,panel});
 const studio=window.Studio({main,items,prog,esc,link,panel,toast});
 function repair(){
   const data=Mastery.pending(),weak=KS.map(k=>[k,k.leckek.filter(l=>data[key(k,l)])]).filter(x=>x[1].length).sort((a,b)=>b[1].length-a[1].length);
   main.insertAdjacentHTML('beforeend',panel('Amit érdemes újra átnézned','<p>A legutóbb hibásan megoldott feladatokból legfeljebb tízet kapsz egyszerre. A javítás önmagában nem zárja le a leckét.</p>'+weak.map(([k,ls])=>'<details class="weak45"><summary>'+esc(k.cim)+' · '+ls.length+' lecke</summary>'+ls.map(l=>link({id:key(k,l),l})).join('')+'</details>').join('')));
   challenge(true,'javitas');
 }
 const routes={javitas:repair,riport:()=>window.SkolixReport(main,esc),learn,atlas,profile,library,quest:()=>challenge(false),exams:p=>challenge(true,p[1]),labs:p=>window.SkolixLabs(main,esc,p[1]),stories:()=>window.SkolixStories(main,esc,items,link)};
 function open(p){
   if(orbit.has(p[0]))return orbit.open(p);
   if(universe.has(p[0]))return universe.open(p);
   if(p[0]==='studio')return studio.open(p[1]);
   if(Object.hasOwn(campus.names,p[0]))return campus.open(p);
   const title=p[0]==='javitas'?'Javítóműhely':p[0]==='riport'?'Riportműhely':pages.concat(more,[['atlas','Térkép']]).find(x=>x[0]===p[0])[1];
   document.title=title+' — SKOLIX';
   main.innerHTML='<div class="eyebrow">SKOLIX / AKADÉMIA</div><h1>'+esc(title)+'</h1>'+(p[0]==='riport'?'':shortcuts());
   if(['labs','learn','profile'].includes(p[0]))main.insertAdjacentHTML('beforeend',campus.menu());
   routes[p[0]](p);
   if(['labs','atlas','profile'].includes(p[0]))main.querySelector('h1').insertAdjacentHTML('afterend',universe.door());
   if(['learn','labs','profile'].includes(p[0]))main.querySelector('h1').insertAdjacentHTML('afterend',studio.nav());
   if(["profile","learn","labs"].includes(p[0]))main.querySelector("h1").insertAdjacentHTML("afterend",orbit.menu());
   if(p[0]==='profile')studio.backup();
   if(['learn','profile','exams'].includes(p[0]))main.querySelector('h1').insertAdjacentHTML('afterend','<a class="repairs45" href="#/javitas">Javítóműhely →</a>');
 }
 return {orbit,universe,studio,campus,nav,tools,shortcuts,open,has:id=>orbit.has(id)||universe.has(id)||id==='studio'||Object.hasOwn(routes,id)||Object.hasOwn(campus.names,id)};
};
