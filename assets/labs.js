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
   main.insertAdjacentHTML('beforeend','<p>15 helyi szimuláció. Kísérletezz mintaadatokkal, külső kapcsolat nélkül.</p><div class="labs">'+labs.map(([slug,name,ic])=>'<a class="labCard" href="#/labs/'+esc(slug)+'">'+PX.island(ic,'a','plain')+esc(name)+'</a>').join('')+'</div>');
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
 const stories=[
 ['Két hívás, egyetlen díj','A DunaTel ugyanazt a hívásrekordot kétszer kapja meg. Az időpont és az összeg két külön hívásnál is egyezhet.','Melyik mező alapján szűrnéd ki az ismétlést?','A forrás által adott stabil eseményazonosító alapján. A második példányt naplózzuk, de nem könyveljük újra.','adatbazis','sql'],
 ['Elfogyott a feltöltőkártya kerete','Két párhuzamos munkamenet ugyanazt a 300 forintos egyenleget olvassa. Mindkettő 200 forintot kér.','Elég az egyenleget kiolvasni?','A vizsgálat és a foglalás egyetlen oszthatatlan művelet legyen. Az első után csak 100 forint szabad.','elosztott','system'],
 ['Egy számla útja','A rendelés 100 router, a raktár 95 darabot igazol. A partner mind a százat számlázza.','Melyik három bizonylatot vetnéd össze?','A megrendelést, az áruátvételt és a számlát. Az öt darab eltérést tisztázni kell.','sap-mm-sd','sap'],
 ['Havi zárás','A számlázó kivonatában 1200 tétel van, a főkönyvi feladásban 1199. Az összeg mégis egyezik.','Elég az összeg szerinti egyezés?','Nem. Ellenőrizd az azonosítókat is. Egy nulla összegű sor hiányát például elfedheti az összegzés.','sap-fico','sql'],
 ['Ügyfélszolgálati agent','Egy ügyfél címmódosítást kér. A robotnak csak olvasási jogosultsága van.','Mit tehet a robot?','Összefoglalhatja a kérést és továbbíthatja jogosult munkatársnak. A módosítást nem igazolhatja vissza.','agent','agent'],
 ['Elavult díjcsomag','A keresés két eltérő díjat talál. Az egyik dokumentum már lejárt.','Mi előzze meg a rangsorolást?','Szűrés hozzáférés, termék és érvényességi idő alapján. A válaszban az érvényes forrás szerepeljen.','rag','rag'],
 ['Pénteki vezetői riport','A heti kivonat megérkezik, de hiányzik a régió oszlop.','Mehet a területi bontás?','Állítsd le az érintett feldolgozást, és jelezd a hiányt. A hiányzó adat nem nulla.','adatmernok','automation'],
 ['Lassú ügyfélportál','Az adatbázis gyors, a várakozási sor mégis növekszik. Egy példány 80 kérésre képes másodpercenként, három működik, de 260 kérés érkezik.','Mekkora a hiány?','Másodpercenként 20 kérés. A negyedik példány a modellben elég lehet, de terheléspróbával kell ellenőrizni.','rendszer','cloud'],
 ['Későn érkező esemény','Egy decemberi hívás rekordja januárban érkezik.','Melyik dátum kerüljön az adattárba?','Mindkettő. A használat napja és a feldolgozás napja külön kérdésre válaszol.','adatmernok','sql'],
 ['Megtérül-e a pilot?','A fiktív fejlesztés ma 1000 egység, egy év múlva 1200 egység nettó pénzáramot ad. A példában a ráta 10%.','Azonos a nyereség és a nettó jelenérték?','A névleges különbség 200. A diszkontált pénzáram 1090,91, a nettó jelenérték 90,91.','erp','finance']
 ];
 main.insertAdjacentHTML('beforeend','<p>A DunaTel kitalált szolgáltató. Oldd meg az eseteket, majd ellenőrizd a döntésed a laborban.</p>'+stories.map(([title,story,question,answer,k,lab],i)=>'<section class="pane"><h2>'+(i+1)+'. '+esc(title)+'</h2><p>'+esc(story)+'</p><b>'+esc(question)+'</b><details><summary>Megoldás</summary><p>'+esc(answer)+'</p>'+link(items.find(x=>x.k.id===k))+'</details><a class="jump" href="#/labs/'+esc(lab)+'">Kipróbálom a laborban →</a></section>').join(''));
};
