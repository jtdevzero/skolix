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
 // A szakmai célhoz egy helyzet, három válasz, a helyes index és az indok tartozik.
 const cases=[
  ['A kereső csak a tavalyi ügyféltájékoztatót találta meg. Mennyibe kerül ma a szolgáltatás?',
   ['Közlöm a régi árat.','Jelzem a hiányt, és az aktuális díjtáblát kérem.','A modell becslését adom meg pontos árként.'],1,'A tavalyi dokumentum a tavalyi árat támasztja alá. Mai árhoz ma érvényes forrás kell.'],
  ['24 havi adatból a következő negyedévet becsülöd. Hogyan utánoznád ezt egy egyszeri visszatesztben?',
   ['Az utolsó három hónapot félreteszem, az első 21 hónapon tanítok.','Véletlenül kiválasztok három hónapot.','Mind a 24 hónapot felhasználom a tanításhoz és a méréshez.'],0,'Az időrendi határ megakadályozza, hogy a vizsgált hónapok jövőjéből is tanulj.'],
  ['A terv 100 darab 20 Ft-ért, a tény 110 darab 22 Ft-ért. Mennyi a mennyiségi hatás terváron?',
   ['420 Ft','220 Ft','200 Ft'],2,'10 többletdarab × 20 Ft = 200 Ft. A fennmaradó 220 Ft az árváltozás hatása a tényleges mennyiségen.'],
  ['Egy rendelés több tételsorban szerepel. Hogyan számolod meg a rendeléseket, ha minden rendelésnek egyedi azonosítója van?',
   ['Összeadom a mennyiségeket.','Megszámolom a különböző rendelésazonosítókat.','Megszámolom a tételsorokat.'],1,'A tételsorok száma csak egysoros rendeléseknél egyezik meg a rendelések számával.'],
  ['A fájllista három eleme január.csv, jegyzet.txt és február.csv. Melyik feltétel választja ki a két CSV-fájlt?',
   ['nev.endswith(".csv")','nev == "csv"','nev.startswith(".csv")'],0,'Az endswith a fájlnév végét vizsgálja. A pont a kiterjesztés része.'],
  ['A megrendelésen 80 darab szerepel, az átvételi bizonylaton 75, a számlán 80. Melyik eltérést vizsgálod először?',
   ['A számla és a rendelés közötti 5 darabot.','Nincs eltérés.','Az átvétel és a számla közötti 5 darabot.'],2,'A megrendelt és a számlázott mennyiség azonos. Az átvétel igazolása öt darabbal kevesebbről szól.'],
  ['A rendelési szolgáltatás válasza késik. Nem tudod, hogy a rendszer már létrehozta-e a rendelést. Mit ellenőrzöl?',
   ['Új azonosítóval azonnal újraküldöm.','Az eredeti kérés azonosítójával lekérdezem az állapotot.','Sikeresnek jelölöm.'],1,'A késő válasz önmagában nem igazolja a sikert vagy a hibát. Az eredeti azonosítóval követhető a kérés.'],
  ['Egy csapatnak csak régiónkénti darabszámokra van szüksége. Mit osztasz meg?',
   ['Az ellenőrzött régiós összesítést.','A teljes ügyféltáblát.','A névsort cím nélkül.'],0,'A feladathoz összesítés kell. Az egyedi ügyféladatok nem segítik a számolvasást.'],
  ['Egy órában 500 hívási kísérletből 15 sikertelen. Mekkora a sikertelen kísérletek aránya?',
   ['15%','97%','3%'],2,'15 / 500 = 0,03. A 97% a sikeres kísérletek aránya.'],
  ['A napi riport elkészült, de az egyik régió fájlja hiányzik. Mi legyen a teljes vállalati riporttal?',
   ['Kiküldöm, a hiányt nullának véve.','Megállítom a kiküldést, és jelzem a hiányzó régiót.','Észrevétlenül beillesztem a tegnapi adatot.'],1,'A hiányzó adat és a nulla különböző állítás. A teljességvizsgálatnak a kiküldés előtt kell megtörténnie.']
 ];
 function challenge(i,esc){
   const [q,options]=cases[i];
   return '<fieldset class="case5"><legend>Próbáld ki</legend><p>'+esc(q)+'</p>'+options.map((v,j)=>'<button data-case="'+i+'" data-option="'+j+'">'+esc(v)+'</button>').join('')+'<output aria-live="polite"></output></fieldset>';
 }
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
   const anchor=current;
   let h='<h1>Felfedező</h1><nav class="tools5"><a href="#/orbit">Mai terv</a><a href="#/library">Fogalomtár</a><a href="#/vallalat">DunaTel projekt</a></nav>';
   if(current){
     h+=panel(current.l.cim,href(p[1]+'/'+p[2],'← Vissza a leckéhez')+'<p>Válassz egy elemet az ábráról. A közös kifejezések más leckékhez vezetnek.</p><div class="tools5" id="terms5"></div><div id="related5" aria-live="polite"></div>');
   }
   h+=panel('Keresés a tananyagban','<label>Leckék, ábrák, magyarázatok és saját jegyzetek<input id="find5" type="search" placeholder="Például számla, memória, SQL"></label><output id="count5"></output><div id="results5"></div><button hidden id="more5">További találatok</button>');
   const now=new Date(),days=Array.from({length:28},(_,i)=>ymd(new Date(now.getFullYear(),now.getMonth(),now.getDate()-27+i)));
   h+=panel('Az elmúlt négy hét','<p>'+days.filter(d=>prog.days.includes(d)).length+' aktív nap · '+Object.keys(pending).length+' javítandó lecke</p><div class="heat5">'+days.map(d=>'<span title="'+esc(d)+'" class="'+(prog.days.includes(d)?'active5':'')+'">'+Number(d.slice(-2))+'</span>').join('')+'</div><small>A smaragdzöld mezők a tanulási napok. Az utolsó mező a mai nap.</small><a href="#/javitas">Hibafüzet →</a>');
   h+=panel('Tíz szakmai útvonal',tracks.map(([name,ids,goal],i)=>{
     const list=ids.split(' ').flatMap(k=>catalog.filter(x=>x.k.id===k));
     const next=list.find(x=>pending[x.id])||list.find(x=>!prog.done[x.id])||list[0];
     return '<details><summary>'+esc(name)+' · '+list.filter(x=>prog.done[x.id]).length+'/'+list.length+'</summary><p>'+esc(goal)+'</p>'+challenge(i,esc)+href(next.id,'Ajánlott · '+next.l.cim)+ids.split(' ').map(id=>{
       const rows=list.filter(x=>x.k.id===id),first=rows.find(x=>!prog.done[x.id])||rows[0];
       return href(first.id,first.k.cim);
     }).join('')+'</details>';
   }).join(''));
   main.innerHTML=h;
   const $=s=>main.querySelector(s),field=$('#find5');
   for(const button of main.querySelectorAll('[data-case]')){
     button.onclick=()=>{
       const group=button.closest('fieldset');
       const [,,correct,why]=cases[Number(button.dataset.case)];
       const ok=Number(button.dataset.option)===correct;
       group.querySelector('output').textContent=(ok?'Helyes. ':'Gondold át újra. ')+why;
       for(const option of group.querySelectorAll('button'))option.setAttribute('aria-pressed',String(option===button));
       group.dataset.correct=String(ok);
     };
   }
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
