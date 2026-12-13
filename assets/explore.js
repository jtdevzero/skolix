'use strict';
window.Explore=(()=>{
 const clean=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const tracks=[
  ['AI-rendszerek','llm rag agent agent-terv ai-teszt','Ellenőrizd, mikor kell egy válaszhoz új forrást keresni.'],
  ['Adattudomány','statisztika ab-teszt idosorok forecast','Válassz időrendi tesztmintát egy előrejelzéshez.'],
  ['Kontrolling','koltseg riport-terv forecast sap-kontroll','Bontsd fel a terveltérést ár- és mennyiségi hatásra.'],
  ['Excel és Power BI','dontes-excel dontes-query dontes-adatmodell dontes-bi','Vezesd végig a nyers adatot egy ellenőrzött mutatóig.'],
  ['Python','algo dontes-python-lista dontes-python-fajl','Tervezz ismételhető fájlfeldolgozást.'],
  ['SAP és ERP','erp sap-alapok sap-mm-sd sap-fico sap-beszerzes','Kövesd a rendeléstől a könyvelésig vezető utat.'],
  ['Szoftverarchitektúra','rendszer api elosztott arch-dontes','Azonosítsd a szolgáltatások függőségeit.'],
  ['Adatvédelem és biztonság','biztonsag webbiztonsag megbizhatosag','Határozd meg a feladat elvégzéséhez szükséges jogosultságokat.'],
  ['Telekommunikáció','halozat dunatel dontes-telco dontes-ugyfel','Kapcsold össze a hálózati eseményt az ügyfélélménnyel.'],
  ['Üzleti automatizálás','riport-adat adat-minoseg riport-ai dontes-munka','Tervezz emberi ellenőrzési pontot az automatikus riportba.']
 ];
 let catalog;
 function open({main,esc,prog,lessonIndex,find,ymd},p){
   document.title='Felfedező — SKOLIX';
   const current=find(p[1],p[2]);
   const href=(id,label)=>'<a href="#/l/'+esc(id)+'">'+esc(label)+'</a>';
   const panel=(name,body)=>'<section class="panel5"><h2>'+esc(name)+'</h2>'+body+'</section>';
   if(!catalog)catalog=Array.from(lessonIndex,([id,{k,l}])=>({
     id,l,k,title:clean(l.cim),terms:l.n.map(n=>clean(n[1])),
     text:clean([k.cim,l.cim,...l.r,...l.s.map(s=>s.t),...l.n.flatMap(n=>n.slice(1,3))].join(' '))
   }));
   let notes={};
   try{notes=JSON.parse(localStorage.getItem('skolix-notes-v1'))||{}}catch{}
   const pending=Mastery.pending();
   const anchor=current||lessonIndex.get(prog.last);
   let h='<h1>Felfedező</h1><nav class="tools5"><a href="#/orbit">Mai terv</a><a href="#/library">Fogalomtár</a><a href="#/vallalat">DunaTel projekt</a></nav>';
   if(current){
     h+=panel(current.l.cim,href(p[1]+'/'+p[2],'← Vissza a leckéhez')+'<p>Válassz egy elemet az ábráról. A közös kifejezések más leckékhez vezetnek.</p><div class="tools5" id="terms5"></div><div id="related5" aria-live="polite"></div>');
   }
   h+=panel('Keresés a tananyagban','<label>Leckék, ábrák, magyarázatok és saját jegyzetek<input id="find5" type="search" placeholder="Például számla, memória, SQL"></label><output id="count5"></output><div id="results5"></div><button hidden id="more5">További találatok</button>');
   const now=new Date(),days=Array.from({length:28},(_,i)=>ymd(new Date(now.getFullYear(),now.getMonth(),now.getDate()-27+i)));
   h+=panel('Az elmúlt négy hét','<p>'+days.filter(d=>prog.days.includes(d)).length+' aktív nap · '+Object.keys(pending).length+' javítandó lecke</p><div class="heat5">'+days.map(d=>'<span title="'+esc(d)+'" class="'+(prog.days.includes(d)?'active5':'')+'">'+Number(d.slice(-2))+'</span>').join('')+'</div><small>A smaragdzöld mezők a tanulási napok. Az utolsó mező a mai nap.</small><a href="#/javitas">Hibafüzet →</a>');
   h+=panel('Tíz szakmai útvonal',tracks.map(([name,ids,goal])=>{
     const list=ids.split(' ').flatMap(k=>catalog.filter(x=>x.k.id===k));
     const next=list.find(x=>pending[x.id])||list.find(x=>!prog.done[x.id])||list[0];
     return '<details><summary>'+esc(name)+' · '+list.filter(x=>prog.done[x.id]).length+'/'+list.length+'</summary><p>'+esc(goal)+'</p>'+href(next.id,'Ajánlott · '+next.l.cim)+ids.split(' ').map(id=>{
       const rows=list.filter(x=>x.k.id===id),first=rows.find(x=>!prog.done[x.id])||rows[0];
       return href(first.id,first.k.cim);
     }).join('')+'</details>';
   }).join(''));
   main.innerHTML=h;
   const $=s=>main.querySelector(s),field=$('#find5');
   let hits=[],limit;
   function show(){
     $('#count5').textContent=hits.length+' találat';
     $('#results5').innerHTML=hits.slice(0,limit).map(x=>href(x.id,x.k.cim+' · '+x.l.cim)).join('');
     $('#more5').hidden=hits.length<=limit;
   }
   field.oninput=()=>{
     const q=clean(field.value.trim()),words=q.split(/\s+/);
     hits=q?catalog.filter(x=>words.every(w=>x.text.includes(w)||clean(notes[x.id]||'').includes(w))).sort((a,b)=>Number(b.title.includes(q))-Number(a.title.includes(q))):[];
     limit=8;show();
     if(!q)$('#count5').textContent='';
   };
   $('#more5').onclick=()=>{limit+=8;show()};
   if(current){
     for(const [,term,hint] of anchor.l.n){
       const el=document.createElement('button');
       el.textContent=term;
       el.onclick=()=>{
         for(const b of $('#terms5').children)b.setAttribute('aria-pressed',String(b===el));
         const q=clean(term);
         const matches=catalog.filter(x=>x.l!==anchor.l&&(x.terms.includes(q)||x.title.includes(q)));
         const scene=anchor.l.s.find(s=>clean(s.t).includes(q));
         $('#related5').innerHTML='<p>'+esc([hint,scene?.t].filter(Boolean).join(' ')||anchor.l.r[0])+'</p>'+matches.slice(0,4).map(x=>href(x.id,x.k.cim+' · '+x.l.cim)).join('');
         field.value=term;field.oninput();
       };
       $('#terms5').append(el);
     }
     $('#terms5').firstChild?.click();
   }
 }
 return {open};
})();
