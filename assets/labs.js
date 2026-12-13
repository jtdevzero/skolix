'use strict';
// A laborok helyi, determinisztikus modellek. A szabad szöveg csak adat.
window.SkolixLabs=function(main,esc,id){
 const fmt=n=>n.toLocaleString('hu-HU',{maximumFractionDigits:2});
 const words=t=>t.toLocaleLowerCase('hu').match(/[\p{L}\p{N}]+/gu)||[];
 const docs=['A számla a mobil alkalmazásban érhető el.','A jelszó cseréjéhez kérj új belépési kódot.','A mobil adatkeret a hónap első napján újul meg.'];
 const labs=[
 ['agent','Agentépítő','robot','Állíts össze egy ügyfélszolgálati folyamatot. A modell itt csak tervet készít.',[
 ['Feladat',['Számla keresése','Cím módosítása']],['Elérhető eszköz',['Keresés','Keresés és módosítás']],['Jóváhagyás',['Várakozik','Megérkezett']]],
 ([a,b,c])=>!a?'1. Kérés → 2. Keresés → 3. Találat megjelenítése':!b?'Megállás. Az eszköz csak olvasni tud.':!c?'Tervezet elkészült. A módosítás emberi jóváhagyásra vár.':'Kérés → azonosított rekord → jóváhagyott módosítás → visszaolvasás.'],
 ['prompt','Promptműhely','chat','Hasonlítsd össze a feladatleírást a kiegészített változattal.',['Feladat|Foglalj össze egy havi riportot','Célközönség|üzleti vezető','Kimenet|három pont, eltérés és következő lépés'].map(s=>s.split('|')),([a,b,c])=>'Eredeti kérés\n'+a+'\n\nPontosított kérés\n'+a+'\nCélközönség: '+b+'\nFormátum: '+c+'\nCsak a mellékelt riportból dolgozz. A hiányzó adatokat jelöld.'],
 ['token','Szövegbontó','token','Szemléltető bontás. A valódi modellek saját szótáruk alapján más tokeneket képeznek.',[['Szöveg','Az AI magyarul is válaszol.'],['Egység',['Szó','Karakter','Három karakter']]],([s,i])=>{const a=i===0?words(s):i===1?Array.from(s):s.match(/.{1,3}/gu)||[];return a.length+' egység\n'+a.map(t=>'['+t+']').join(' ') }],
 ['context','Kontextusablak','window','Tarts fenn helyet a válasznak, majd ellenőrizd, elférnek-e az előzmények.',[['Keret',4096,512,16384],['Előzmény és kérdés',3500,0,20000],['Válaszkeret',1024,0,4096]],([a,b,c])=>a>=b+c?fmt(a-b-c)+' token maradt.':fmt(b+c-a)+' token hiányzik. Rövidítsd az előzményt vagy módosítsd a válaszkeretet.'],
 ['rag','Dokumentumkereső','search','Pontos szóegyezést használunk. Próbáld ki a „mobil” és az „adatkeret” szavakat.',[['Kérdés','mobil adatkeret'],['Átadott találatok',2,1,3]],([q,n])=>docs.map(d=>[Array.from(new Set(words(q))).filter(w=>words(d).includes(w)).length,d]).filter(x=>x[0]).sort((a,b)=>b[0]-a[0]).slice(0,n).map(([v,d])=>v+' egyezés · '+d).join('\n')||'Nincs egyező forrás. Ne találj ki választ.'],
 ['vector','Vektortér','vector','A referencia iránya (1, 0). Változtasd a másik vektor koordinátáit.',[['X',3,-10,10],['Y',4,-10,10]],([x,y])=>x||y?'Hossz: '+fmt(Math.hypot(x,y))+'\nKoszinuszos hasonlóság: '+fmt(x/Math.hypot(x,y)):'A nullvektor iránya nem értelmezett.'],
 ['mcp','MCP-stúdió','plug','Próbáld ki, hogyan függ az engedély az eszköz típusától. A példa nem kapcsolódik szerverhez.',[['Eszköz',['Naptár olvasása','Esemény létrehozása']],['Engedély',['Nincs','Olvasás','Olvasás és írás']]],([a,b])=>b>a?'Kliens → szerver → engedélyezett eszköz → mintaválasz':'A szerver elutasítja a műveletet. Hiányzik az engedély.'],
 ['neuron','Egy neuron','chip','ReLU aktiváció. A negatív súlyozott összegből nulla lesz.',[['Bemenet',3,-10,10],['Súly',2,-10,10],['Eltolás',-2,-30,30]],([x,w,b])=>x+' × '+w+' + ('+b+') = '+(x*w+b)+'\nKimenet: '+Math.max(0,x*w+b)],
 ['api','API-tervező','code','Kérések egy elképzelt jegykezelő API-ban.',[['Művelet',['GET /jegyek/7','POST /jegyek']],['Adat',['Megvan','Hiányzik']]],([a,b])=>a?b?'400 · A kötelező mező hiányzik.':'201 · Új jegy létrehozva.':b?'404 · Nincs ilyen jegy.':'200 · A 7-es jegy nyitva.'],
 ['sql','SQL-műhely','table','A minta három tétele Budapest 1200, Győr 800 és Budapest 500. A vezérlők szűrést modelleznek.',[['Város',['Mind','Budapest','Győr']],['Minimum összeg',500,0,2000]],([i,n])=>{const town=['','Budapest','Győr'][i],r=[['Budapest',1200],['Győr',800],['Budapest',500]].filter(([v,a])=>(!i||town===v)&&a>=n);return 'SELECT varos, osszeg FROM tetelek WHERE osszeg >= '+n+(i?" AND varos = '"+town+"'":'')+';\n'+(r.map(t=>t.join(' · ')).join('\n')||'Üres eredmény')}],
 ['cloud','Felhőkapacitás','cloud','Egy példány másodpercenként 80 kérést kezel. A modell egyenletes terhelést feltételez.',[['Példány',3,1,20],['Kérés másodpercenként',230,1,1800]],([a,b])=>'Kapacitás: '+a*80+' kérés/s\n'+(b>a*80?'Túlterhelés. Legalább '+Math.ceil(b/80)+' példány kell.':'Kihasználtság: '+fmt(b/(a*80)*100)+'%')],
 ['sap','Számlaegyeztetés','balance','Egyszerűsített, eltérést nem engedő háromoldalú egyeztetés darabszám alapján.',[['Megrendelt',100,0,200],['Beérkezett',95,0,200],['Számlázott',100,0,200]],([a,b,c])=>a===b&&b===c?'A három mennyiség egyezik. Az ár még külön vizsgálandó.':'Ellenőrzés szükséges. A beérkezés eltérése a rendeléstől '+(b-a)+' db, a számla eltérése a beérkezéstől '+(c-b)+' db.'],
 ['finance','Projektértékelés','coin','Fiktív példa egy év végi pénzárammal, ezer forintban. NPV = pénzáram / (1 + ráta) − beruházás.',[['Beruházás',1000,1,10000],['Pénzáram',1200,0,15000],['Diszkontráta (%)',10,0,50]],([a,b,c])=>'Egyszerű ROI: '+fmt(100*(b-a)/a)+'%\nNettó jelenérték: '+fmt(b/(1+c/100)-a)+' ezer Ft'],
 ['automation','Automatizálás','gear','Döntsd el, mit tegyen a rendszer a heti riporttal.',[['Esemény',['Fájl érkezett','Nincs fájl']],['Adatellenőrzés',['Hibátlan','Hiányzó oszlop']],['Művelet',['Mentés','Jóváhagyás kérése']]],([a,b,c])=>a?'Várakozás a következő eseményre.':b?'Beolvasás → hibajegyzék → leállítás':'Beolvasás → ellenőrzés → összesítés → '+(c?'jóváhagyási sor':'helyi riport')],
 ['system','Rendszertervező','net','Tervezd meg egy válasz útját. A modell a hálózati késést figyelmen kívül hagyja.',[['Kérés',100,1,10000],['Gyorsítótár találati aránya (%)',80,0,100],['Adatbázis ideje (ms)',50,1,500]],([a,b,c])=>'Kliens → gyorsítótár → adatbázis\nVárható adatbázishívás: '+fmt(a*(1-b/100))+'\nÁtlagos idő 2 ms kereséssel: '+fmt(2+c*(1-b/100))+' ms']
 ];
 const list=labs.find(x=>x[0]===id);
 if(!list){
   main.insertAdjacentHTML('beforeend','<a class="jump" href="#/riport">Riportműhely · 3 havi kihívás →</a><p>15 helyi szimuláció. Kísérletezz mintaadatokkal, külső kapcsolat nélkül.</p><div class="labs">'+labs.map(([slug,name,ic])=>'<a class="labCard" href="#/labs/'+esc(slug)+'">'+PX.island(ic,'a','plain')+esc(name)+'</a>').join('')+'</div>');
   return;
 }
 const [,name,ic,intro,fields,calc]=list;
 main.insertAdjacentHTML('beforeend','<section class="pane lab"><h2>'+PX.svg(ic,'a',3)+' '+esc(name)+'</h2><p>'+esc(intro)+'</p>'+fields.map(([title,v,min,max])=>'<label>'+esc(title)+(Array.isArray(v)?'<select>'+v.map((label,i)=>'<option value="'+i+'">'+esc(label)+'</option>').join('')+'</select>':typeof v==='string'?'<input maxlength="320" value="'+esc(v)+'">':'<input type="number" step="1" required min="'+min+'" max="'+max+'" value="'+v+'">')+'</label>').join('')+'<output aria-live="polite"></output><a class="jump" href="#/labs">← Laborok</a></section>');
 const lab=main.querySelector('.lab'),inputs=[...lab.querySelectorAll('input,select')];
 function update(){
   const bad=inputs.findIndex(e=>!e.validity.valid);
   lab.querySelector('output').textContent=bad<0?calc(inputs.map(e=>e.type==='text'?e.value:Number(e.value))):'Adj meg egész számot '+fields[bad][2]+' és '+fields[bad][3]+' között.';
 }
 lab.oninput=update;update();
};
window.SkolixStories=function(main,esc,items,link){
 const stories=AK.dunaCases;
 main.insertAdjacentHTML('beforeend','<p>A DunaTel kitalált szolgáltató. Oldd meg az eseteket, majd próbáld ki a kapcsolódó laborokat.</p>'+stories.map(([title,story,question,answer,k,lab],i)=>'<section class="pane"><h2>'+(i+1)+'. '+esc(title)+'</h2><p>'+esc(story)+'</p><b>'+esc(question)+'</b><div class="decision"></div>'+link(items.filter(x=>x.k.id==='dunatel')[i],'Animált lecke')+'<details><summary>Megoldás</summary><p>'+esc(answer)+'</p>'+link(items.find(x=>x.k.id===k))+'</details><a class="jump" href="#/labs/'+esc(lab)+'">Kipróbálom a laborban →</a></section>').join(''));
 const choices=[
   ['A rekord forrásazonosítóját nézem','Az időpontot és az árat nézem','Két egyforma árú hívás közül az egyik elveszhet.','A hívás újbóli beküldésekor is ugyanaz marad az azonosító.'],
   ['Egy lépésben ellenőrzök és foglalok','Mindkét munkamenetnek jóváhagyom a 200 Ft-ot','A két kérés együtt 100 forinttal meghaladja a keretet.','Az első foglalás után a második kérés már csak 100 forintot lát.'],
   ['Összevetem a rendelést, átvételt és számlát','Kifizetem a megrendelt mennyiséget','Öt router átvételére nincs igazolás.','Az eltérés tisztázásáig az öt hiányzó darab kifizetése várhat.'],
   ['Tételenként párosítok','Az egyező végösszeg alapján lezárom a hónapot','Egy kimaradó nullás tétel például láthatatlan marad.','A párosítás megmutatja, melyik forrássorhoz nincs könyvelés.'],
   ['Jogosult ügyintézőhöz továbbítom','Visszaigazolom az új címet','Az ügyfél késznek hiszi az el nem végzett módosítást.','A kérést átadtad. A mentésről az ügyintéző tud nyilatkozni.'],
   ['Érvényesség és jogosultság alapján szűrök','A legjobb szöveges találatot választom','A lejárt árlista is lehet tökéletes szöveges egyezés.','A díjhoz most már érvényes forrást is tudsz rendelni.'],
   ['Javított kivonatot kérek','Az összes sort a központi régióba teszem','A központ kimutatott forgalma megnő, miközben más régiók eltűnnek.','A régiók szerinti bontás a javított adat ellenőrzése után indulhat.'],
   ['Negyedik példánnyal terheléspróbát indítok','Megduplázom a várósor méretét','A nagyobb sor is megtelik, ha másodpercenként húsz kérés bent marad.','A modellben 320 kérés/s a kapacitás. A próbán a közös szűk keresztmetszeteket is figyeld.'],
   ['A hívás és a betöltés dátumát is megőrzöm','Csak a januári beérkezést rögzítem','A decemberi használat átcsúszik a következő évbe.','A forgalmat és a feldolgozás késését külön mérheted.'],
   ['A jövőbeli pénzáramot 1,10-zel osztom','Közvetlenül kivonom az 1000-et az 1200-ból','A 200 egység névleges különbség. A két összeg időpontja eltér.','Az 1090,91 egységnyi jelenértékből 90,91 marad a befektetés levonásakor.']
 ];
 const sequences=[
   ['Kiolvasom az eseményazonosítót','Ellenőrzöm, hogy új-e','Csak az új tételt könyvelem'],
   ['Megnyitom a tranzakciót','Ellenőrzöm és lefoglalom a keretet','Véglegesítem a foglalást'],
   ['Rögzítem a rendelést','Igazolom a tényleges átvételt','Egyeztetem az eltérő számlát'],
   ['Kinyerem mindkét tétellistát','Összepárosítom az azonosítókat','Kivizsgálom a pár nélküli sorokat'],
   ['Azonosítom a kért módosítást','Ellenőrzöm a szükséges jogot','Jogosult ügyintézőhöz továbbítok'],
   ['Kiszűröm a lejárt és tiltott forrásokat','Rangsorolom a megmaradt találatokat','Hivatkozom az érvényes díjra'],
   ['Észlelem a hiányzó oszlopot','Leállítom az érintett feldolgozást','Újraellenőrzöm a javított adatot'],
   ['Megmérem a bejövő és kiszolgált forgalmat','Kiszámolom a kapacitáshiányt','Terheléspróbával ellenőrzöm a bővítést'],
   ['Rögzítem az esemény idejét a hálózatban','Betöltéskor hozzáadom az érkezési időt','Elkészítem a késési kimutatást'],
   ['Azonosítom a jövőbeli pénzáramot','Kiszámítom a jelenértékét','Levonással meghatározom a nettó jelenértéket']
 ];
 main.querySelectorAll('.decision').forEach((box,i)=>{
   const [right,wrong,loss,gain]=choices[i];
   const options=Math.random()<.5?[right,wrong]:[wrong,right];
   box.innerHTML=options.map(t=>'<button class="answer" aria-pressed="false">'+esc(t)+'</button>').join('')+'<div role="status"></div>';
   const buttons=box.querySelectorAll('button');
   buttons.forEach((button,j)=>button.onclick=()=>{
     buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
     const status=box.lastElementChild;
     status.textContent=options[j]===right?'Jó döntés. '+gain:'Következmény. '+loss+' Próbáld ki a másik lehetőséget.';
     if(options[j]!==right)return;
     const task=document.createElement('div');
     task.className='orderTask';
     status.append(task);
     const steps=sequences[i];
     let current=0;
     const order=Math.random()<.5?[2,0,1]:[1,2,0];
     task.innerHTML='<p><b>Milyen sorrendben járnál el?</b></p>'+order.map(n=>'<button class="answer" data-order="'+n+'">'+esc(steps[n])+'</button>').join('')+'<ol></ol><p tabindex="-1">Válaszd az első lépést.</p>';
     const message=task.lastElementChild;
     task.querySelectorAll('button').forEach(step=>step.onclick=()=>{
       if(Number(step.dataset.order)!==current){
         message.textContent='Ezt valami megelőzi. Keresd a szükséges előfeltételt.';return;
       }
       const li=document.createElement('li');li.textContent=steps[current++];task.querySelector('ol').append(li);
       step.hidden=true;
       message.textContent=current===3?'Kész! Helyes a teljes folyamat.':'Válaszd a következő lépést.';
       (task.querySelector('button:not([hidden])')||message).focus();
     });
   });
 });
};
