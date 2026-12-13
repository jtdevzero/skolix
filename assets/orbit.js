'use strict';
window.Orbit=({main,items,prog,esc,link})=>{
 const $=s=>main.querySelector(s);
 const href=(path,name)=>'<a href="#/'+esc(path)+'">'+esc(name)+' →</a>';
 const menu=()=>'<nav class="orbitNav" aria-label="Akadémia">'+[['orbit','Tudásprofil'],['models','Kísérletek'],['company','DunaTel zárás'],['evidence','Munkanapló']].map(([p,n])=>href(p,n)).join('')+'</nav>';
 const level=x=>!prog.done[x.id]?0:1+Math.min(4,prog.quiz[x.id]?.b||0);
 const levels=['Kezdés előtt','Teljesítve','Helyes válasz','Két siker','Három siker','Négy vagy több siker'];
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
   const pending=Mastery.pending();
   const role=AK.karrier.find(r=>JSON.stringify(r.id)===read('skolix-career'));
   const ordered=items.slice().sort((a,b)=>Number(!!pending[b.id])-Number(!!pending[a.id])||rank(a)-rank(b)||Number(!!role?.k.includes(b.k.id))-Number(!!role?.k.includes(a.k.id)));
   $('#work4').innerHTML='<section><h2>Mai útvonal</h2><p>A hibák és az esedékes ismétlések kerülnek előre. Azonos helyzetben a választott pálya élvez elsőbbséget.</p><div class="tabs4">'+[5,15,30].map(n=>'<button data-time="'+n+'">'+n+' perc</button>').join('')+'</div><div id="queue4"></div></section><section><h2>Tudásszintek</h2><p>A teljesítés után az egymást követő helyes kvízválaszokat számoljuk. Hibánál a sorozat újraindul.</p>'+levels.slice(1).map((name,i)=>{
     const n=items.filter(x=>level(x)===i+1).length;
     return '<label>'+esc(name)+' · '+n+'<progress max="'+items.length+'" value="'+n+'"></progress></label>';
   }).join('')+href('ismetles','Ismétlő')+'</section><section><h2>Akadémiák</h2>'+href('library','Fogalmak és leckék')+'<div id="schools4"></div></section>';
   const buttons=main.querySelectorAll('[data-time]');
   buttons.forEach(b=>b.onclick=()=>{
     buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
     $('#queue4').innerHTML=ordered.slice(0,Number(b.dataset.time)/5).map(x=>'<article><small>'+esc(pending[x.id]?"Hibafüzet · javításra vár":reasons[rank(x)])+'</small>'+link(x)+'<span>'+esc(rank(x)===3?'Folyamatban':levels[level(x)])+'</span></article>').join('');
   });
   buttons[1].click();
   schools(pending);
 }
 function read(key){try{return localStorage.getItem(key)}catch{return null}}
 // név, kurzusok, változó, maximum, feladat, számítás, egység, magyarázat
 const labs=[
 ['Adatfolyam','adatmernok adat-minoseg','Hibás sorok',20,'100 sorból hány jut át a szűrőn?',x=>100-x,'sor','Minden hibás sort egyszer utasítunk el. Az elfogadott és a hibás sorok együtt adják a bemenetet.'],
 ['Neuron','gt-alapok mlops','Bemenet',10,'A súly 3, az eltolás −12. Mennyi a ReLU kimenete?',x=>Math.max(0,3*x-12),'','A súlyozott összeg negatív részét a ReLU nullára vágja. Nézd meg, mi változik 4 fölött.'],
 ['Figyelmi mátrix','llm ai-teszt','Tokenek',10,'Oksági maszknál hány megengedett kapcsolat van egy fejben az önkapcsolatokkal együtt?',x=>x*(x+1)/2,'kapcsolat','Az első token egy, a második kettő, az utolsó az összes addigi pozíciót látja. Add össze a sorok hosszát.'],
 ['Döntési fa','algo termek','Pontszám',10,'7 ponttól automatikus az elfogadás. Alatta két ellenőr kell. Hány ellenőr dolgozik ezen az ügyön?',x=>x>=7?0:2,'fő','A határérték az automatikus ághoz tartozik. A 6 és a 7 összehasonlítása jó határteszt.'],
 ['Ügynökciklus','agent agent-terv mcp','Körök',8,'Egy tervezés után körönként két eszközhívás fut. Hány eszközhívás történt?',x=>2*x,'hívás','A tervezés itt nem hív eszközt. Az ismétlések számának korlátozása a költséget is korlátozza.'],
 ['Kötegelt betöltés','adatbazis sap-bevezetes','Sorok',40,'Legfeljebb 8 sor fér egy kötegbe. Hány írás szükséges?',x=>Math.ceil(x/8),'írás','A töredéknek is kell írás. Hasonlítsd össze a 16 és a 17 soros esetet.'],
 ['Táblakapcsolat','sql-gyakorlat sql-elemzes','Kettős találatok',10,'Tíz bal kulcs mindegyike legalább egyszer illeszkedik. Néhány pontosan kétszer. Hány sor lesz a JOIN után?',x=>10+x,'sor','Minden kettős találat egy többletsort hoz létre. Összegzés előtt ellenőrizd a kulcsok egyediségét.'],
 ['Verem','oprendszer nyelvek','Kivételek',8,'Nyolc elemből indulunk. Hány marad a kivételek után?',x=>8-x,'elem','A veremből a legutóbb betett elem távozik először. Üres veremből további kivétel nem megengedett.'],
 ['Vektortér','tudasbazis','Vízszintes koordináta',10,'A keresés pontja (2, 3), a dokumentumé (x, 3). Mekkora az euklideszi távolság?',x=>Math.abs(x-2),'egység','A második koordináta azonos. A vízszintes különbség abszolút értéke marad.'],
 ['RAG és kontextus','rag ai-iroda','Találatok',10,'A kérdés 100 token, minden részlet 150 token. Mekkora a bemenet?',x=>100+150*x,'token','A több találat több helyet foglal. A minőséget a relevancia is befolyásolja.'],
 ['API-szekvencia','api web halozat','Egymás utáni kérések',8,'Egy kérés 80 ms, a kapcsolódás egyszeri 40 ms. Mennyi a teljes idő?',x=>40+80*x,'ms','A kérések egymásra várnak. Párhuzamosításkor más lenne a kritikus út.'],
 ['Pénzáramlás','riport-terv sap-fico koltseg','Kiadás millió Ft-ban',20,'A nyitó egyenleg 12, a befolyt összeg 9 millió Ft. Mennyi marad?',x=>21-x,'millió Ft','A pénzmozgás időpontja számít. A kiállított, ki nem fizetett számla itt nem bevétel.'],
 ['Szolgáltatási háló','rendszer arch-dontes felho','Replikák',6,'Egy replika 30 kérést kezel másodpercenként. Az átjáró korlátja 120. Mennyi a kapacitás?',x=>Math.min(120,30*x),'kérés/s','A szűk keresztmetszet négy replika után az átjáró.'],
 ['Kritikus út','devops uzem','Második ág ideje',12,'Két párhuzamos ág közül az első 6 perc. Utánuk 2 perc ellenőrzés jön. Mikor végzünk?',x=>Math.max(6,x)+2,'perc','A később befejeződő ágra kell várni. Az ellenőrzés csak utána indul.'],
 ['Várakozási sor','dunatel elosztott','Érkező ügyek percenként',16,'Üres sorból indulva percenként 8 ügyet zárunk le. Hány marad 5 perc után állandó terhelésnél?',x=>5*Math.max(0,x-8),'ügy','Percenként a beérkezés és a kapacitás pozitív különbségével nő a sor.']
 ];
 function diagram(i,x){
   let svg='';
   const blue='#1546b8',green='#006b50',red='#921c43',gold='#c68a12';
   const line=(a,b,c,d,color=blue)=>svg+='<path d="M'+a+' '+b+'L'+c+' '+d+'" stroke="'+color+'" stroke-width="3"/>';
   const block=(a,b,w,h,color=green)=>svg+='<rect x="'+a+'" y="'+(b+3)+'" width="'+w+'" height="'+h+'" fill="#94a3b8"/><rect x="'+a+'" y="'+b+'" width="'+w+'" height="'+h+'" fill="'+color+'" rx="2"/>';
   const dot=(a,b,c=blue)=>svg+='<circle cx="'+a+'" cy="'+b+'" r="7" stroke="#f8fafc" stroke-width="2" fill="'+c+'"/>';
   const many=(n,fn)=>{for(let j=0;j<n;j++)fn(j)};
   switch(i){
     case 0: many(100,j=>block(12+j%20*13,12+Math.floor(j/20)*20,10,12,j<x?red:green));break;
     case 1: [22,60,98].forEach(y=>{line(36,y,136,60);dot(36,y)});line(136,60,235,60);dot(136,60,gold);block(230,85-labs[i][5](x)*3,24,5+labs[i][5](x)*3);break;
     case 2: {
       const step=Math.min(32,110/x);
       many(x,r=>many(x,c=>block(140+(c-x/2)*step,60+(r-x/2)*step,step-2,step-4,c<=r?blue:'#cbd5e1')));
       break;
     }
     case 3: [68,212].forEach((a,j)=>{const c=(x>=7)===!!j?green:'#94a3b8';line(140,22,a,88,c);dot(a,88,c)});dot(140,22);block(48,98,15,9,red);block(71,98,15,9,red);break;
     case 4: many(x,j=>{let a=18+j*34;line(a,29,a,88);if(j<x-1)line(a,88,a+34,29,gold);dot(a,29);dot(a,88,green)});break;
     case 5: many(x,j=>block(14+Math.floor(j/8)*53,9+j%8*13,42,8,Math.floor(j/8)%2?green:blue));break;
     case 6: many(10,j=>{const a=16+27*j;line(a,20,a-5,90);dot(a,20);dot(a-5,90,green);if(j<x){line(a,20,a+7,68,red);dot(a+7,68,red)}});break;
     case 7: many(8,j=>block(77,98-j*12,126,8,j<8-x?blue:'#cbd5e1'));break;
     case 8: many(11,j=>line(15+j*25,12,15+j*25,108,'#e2e8f0'));line(15,60,265,60);dot(65,60,gold);dot(15+25*x,60,red);break;
     case 9: block(10,32,16,50,gold);many(x,j=>block(30+j*24,32,21,50));break;
     case 10: line(60,4,60,116);line(220,4,220,116);many(x,j=>{line(60,9+j*13,220,14+j*13,green);dot(220,14+j*13,green)});break;
     case 11: block(14,22,144,28,blue);block(158,22,108,28);block(14,66,12*(21-x),28);block(266-12*x,66,12*x,28,red);break;
     case 12: many(x,j=>{let y=60+(j-(x-1)/2)*18;line(67,60,219,y,j<4?blue:gold);dot(219,y,green)});block(49,42,35,34);break;
     case 13: block(14,18,108,22);block(14,50,18*x,22,blue);block(14+18*Math.max(x,6),82,36,19,gold);break;
     case 14: many(5,j=>{let h=2+Math.max(0,x-8)*2*(j+1);block(19+j*51,106-h,38,h,red)});break;
   }
   return '<svg class="plot4" viewBox="0 0 280 120" aria-hidden="true">'+svg+'</svg>';
 }
 function models(id){
   const i=labs[Number(id)]&&Number.isInteger(Number(id))?Number(id):0;
   const [,,label,max,q,calc,unit,why]=labs[i];
   $('#work4').innerHTML='<section><label>Kísérlet<select id="sim4">'+labs.map(([n],j)=>'<option value="'+j+'" '+(i===j?'selected':'')+'>'+esc(n)+'</option>').join('')+'</select></label><div id="plot4"></div><label>'+esc(label)+' · <b id="val4"></b><input id="range4" type="range" min="1" max="'+max+'" value="'+Math.ceil(max/2)+'"></label><p>'+esc(q)+'</p><form id="guess4"><label>Válasz '+(unit?'('+esc(unit)+')':'')+'<input type="number" required id="ans4"></label><button>Ellenőrzés</button></form><output id="result4"></output></section><section><h2>Mit figyelj?</h2><p>'+esc(why)+'</p><button id="compare4">Két beállítás összevetése</button><output id="diff4"></output>'+href('orbit','Vissza az akadémiákhoz')+href('evidence','Eredményeim')+'</section>';
   $('#sim4').onchange=e=>location.hash='/models/'+e.target.value;
   $('#plot4').dataset.model=String(i);
   const value=()=>Number($('#range4').value);
   const draw=()=>{
     $('#val4').textContent=value();
     $('#plot4').innerHTML=diagram(i,value());
     $('#result4').textContent=$('#diff4').textContent=$('#ans4').value='';
   };
   $('#range4').oninput=draw;draw();
   let anchor;
   $('#compare4').onclick=()=>{
     const x=value();
     $('#diff4').textContent=anchor==null?'Kiindulás rögzítve. Mozgasd a csúszkát, majd nyomd meg újra.':anchor+' → '+x+' · Eredmény '+calc(anchor)+' → '+calc(x)+' '+unit+' · Változás '+(calc(x)-calc(anchor));
     anchor=x;
   };
   $('#guess4').onsubmit=e=>{
     e.preventDefault();
     const x=value(),ok=Number($('#ans4').value)===calc(x);
     $('#result4').textContent=ok?'Helyes! '+calc(x)+' '+unit+save('lab'+i,x):'Próbáld újra! '+why;
   };
 }
 const concepts=[
 ['Adatminőség','Hibaarány','Az elutasított rekordok száma osztva az összes vizsgált rekord számával. A szűrés után maradt sorokat nevezőnek használni torzít.'],
 ['Gépi tanulás','ReLU','Olyan aktivációs függvény, amely a negatív bemenetet nullára cseréli, a pozitív bemenetet változatlanul hagyja.'],
 ['Nyelvi modellek','Oksági maszk','Megakadályozza, hogy egy szövegpozíció későbbi tokenekre figyeljen. A saját pozíciója megengedett.'],
 ['Termékdöntések','Küszöbérték','A döntési szabály határa. Mindig vizsgáld meg a pontos határértéket és a két szomszédját is.'],
 ['Ügynöktervezés','Lépéskeret','Az engedélyezett végrehajtási lépések felső határa. Egy lépés több külön eszközhívást is indíthat.'],
 ['Adatmigráció','Kötegméret','Az egy műveletben feldolgozható rekordok száma. A túl nagy köteg növelheti az újrapróbálás költségét.'],
 ['SQL és elemzés','Kardinalitás','Táblák kapcsolatánál azt fejezi ki, hány sor kapcsolódhat a másik oldal egy sorához. Hibás feltételezése dupla elszámoláshoz vezethet.'],
 ['Programozás','LIFO','Az utoljára betett elem kerül ki először. Így működhet egy szerkesztő visszavonási előzménye.'],
 ['Szemantikus keresés','Euklideszi távolság','Az egyes koordináták különbségének négyzetösszegéből vont négyzetgyök. A skálázás megváltoztathatja a legközelebbi találatot.'],
 ['Vállalati AI','Kontextuskeret','Az egyszerre kezelhető tokenek kerete. Dokumentumkereséskor a kérdés és a válasz számára is hagyj helyet.'],
 ['Hálózat és web','Késleltetés','A kérés indítása és a válasz megérkezése közti idő. A másodpercenkénti kérésszám ettől külön mérőszám.'],
 ['Pénzügy és SAP','Cash flow','Egy időszak tényleges pénzmozgásainak egyenlege. A könyvelt eredmény és a pénzeszközök változása eltérhet.'],
 ['Felhőarchitektúra','Szűk keresztmetszet','Az a komponens, amely az adott terhelés mellett korlátozza az egész rendszer áteresztőképességét.'],
 ['Üzemeltetés','Kritikus út','Az egymástól függő tevékenységek leghosszabb időigényű lánca. Rövidítésekor másik út válhat kritikussá.'],
 ['Telekommunikáció','Hátralék','A már beérkezett, még le nem zárt ügyek száma. A növekvő hátralékot átmeneti kapacitásnöveléssel lehet ledolgozni.']
 ];
 const courses=i=>labs[i][1].split(' ');
 const glossary=()=>concepts.map(([,term,def],i)=>[term,def,courses(i)[0]]);
 function related(k){
   const i=labs.findIndex((_,j)=>courses(j).includes(k.id));
   return i<0?'':'<div class="sx">'+href('models/'+i,'Kísérlet · '+labs[i][0])+'</div>';
 }
 function schools(pending){
   $('#schools4').innerHTML=concepts.map(([name,term,def],i)=>{
     const group=items.filter(x=>courses(i).includes(x.k.id));
     const next=group.slice().sort((a,b)=>Number(!!pending[b.id])-Number(!!pending[a.id])||rank(a)-rank(b))[0];
     return '<article><small>'+esc(name)+' · '+group.filter(x=>level(x)>1).length+' / '+group.length+' teljesített lecke helyes kvízválasszal</small><h3>'+esc(term)+'</h3><p>'+esc(def)+'</p>'+link(next)+href('models/'+i,'Kísérlet · '+labs[i][0])+href('exams/'+next.k.id,'Vizsga · '+next.k.cim)+'</article>';
   }).join('');
 }
 const periods=[
   ['Január',500,[120,180,90,150],0,'A rádiós hálózat bővítése miatt két új helyszín indult.'],
   ['Február',600,[150,200,120,100],2,'A karbantartás egy részét a következő hónapra ütemezték át.'],
   ['Március',800,[200,300,120,180],1,'Az új díjszabás hatását ellensúlyozta a kedvezmény.']
 ];
 const labels=['Hálózat','Informatika','Karbantartás','Energia'];
 const pct=i=>{const [,budget,values]=periods[i];return Math.round((values.reduce((a,b)=>a+b,0)-budget)*100/budget)};
 const verdict=n=>n>0?'Túllépés':n<0?'Megtakarítás':'Terv szerint';
 function company(id){
   $("#work4").insertAdjacentHTML("beforebegin",'<nav class="tools5"><a href="#/vallalat">Heti projekt · A beszerzéstől a vezetői döntésig →</a></nav>');
   const i=['1','2'].includes(id)?Number(id):0;
   const [month,budget,values,dup,note]=periods[i];
   const rows=values.map((v,j)=>['DT-'+(100*i+31+j),labels[j],v]);
   rows.splice((dup+2)%5,0,rows[dup]);
   const total=values.reduce((a,b)=>a+b,0);
   const fields=['Melyik bizonylat ismétlődik?','Tisztított összeg (millió Ft)','Eltérés a tervhez képest (%)','Vezetői minősítés'];
   const choices=(name,list)=>'<label>'+esc(name)+'<select required><option value="">Válassz…</option>'+list.map(x=>'<option>'+esc(x)+'</option>').join('')+'</select></label>';
   $('#work4').innerHTML='<section><h2>01 · Számlaellenőrzés</h2><p>Fiktív adatok · millió Ft</p><nav class="tabs4">'+periods.map(([m],j)=>'<button data-period="'+j+'" aria-pressed="'+(i===j)+'">'+esc(m)+'</button>').join('')+'</nav><p>A terv <b>'+budget+' millió Ft</b>. Egy bizonylat kétszer érkezett be. Az azonos azonosítójú tételt csak egyszer számold el.</p><div class="rows4">'+rows.map(([key,area,n])=>'<div><b>'+esc(key)+'</b><span>'+esc(area)+'</span><b>'+n+'</b></div>').join('')+'</div><p>'+esc(note)+'</p>'+href('l/riport-adat/dupla','Segítség a tisztításhoz')+'</section><section><h2>02 · Zárás</h2><form id="close4">'+choices(fields[0],[...new Set(rows.map(r=>r[0]))].sort())+fields.slice(1,3).map(t=>'<label>'+esc(t)+'<input type="number" step="any" required></label>').join('')+choices(fields[3],['Terv szerint','Túllépés','Megtakarítás'])+'<button>Riport ellenőrzése</button></form><output id="message4"></output><div id="report4"></div></section>';
   main.querySelectorAll('[data-period]').forEach(b=>b.onclick=()=>location.hash='/company/'+b.dataset.period);
   const form=$('#close4');
   form.oninput=()=>{$('#message4').textContent=$('#report4').textContent=''};
   form.onsubmit=e=>{
     e.preventDefault();
     const answers=[rows.find(r=>r[1]===labels[dup])[0],total,pct(i),verdict(pct(i))];
     const bad=answers.findIndex((a,j)=>a!==(typeof a==='number'?form.elements[j].valueAsNumber:form.elements[j].value));
     if(bad!==-1){
       $('#message4').textContent=['Hasonlítsd össze a DT-számokat.','A nyers összegből egyszer vond le a duplikált sort.','A tény és a terv különbségét oszd el a tervvel, majd szorozd százzal.','A pozitív költségeltérés túllépést jelent.'][bad];
       form.elements[bad].focus();return;
     }
     $('#message4').textContent='Mind a négy ellenőrzés sikerült.'+save('case'+i,1);
     $('#report4').innerHTML='<h2>03 · Vezetői összefoglaló</h2>'+report(i)+href('company/'+((i+1)%3),'Következő hónap')+href('evidence','Munkanapló');
   };
 }
 function report(i){
   const [month,budget,values,,note]=periods[i],total=values.reduce((a,b)=>a+b,0);
   const bar=(title,n)=>'<label>'+esc(title)+' · '+n+' millió Ft<progress value="'+n+'" max="'+Math.max(total,budget)+'"></progress></label>';
   return '<article><h3>'+esc(month)+' · '+esc(verdict(pct(i)))+'</h3>'+bar('Terv',budget)+bar('Tény',total)+'<p>Eltérés '+(pct(i)>0?'+':'')+pct(i)+'% ('+(total-budget)+' millió Ft).</p><p>'+esc(note)+'</p></article>';
 }
 const journal='skolix-evidence-v1';
 function records(){
   try{
     const obj=JSON.parse(localStorage.getItem(journal)||'{}');
     if(!window.validEvidence(obj))throw Error();
     return obj;
   }catch{return null}
 }
 function save(key,x){
   try{
     const obj=records();
     obj[key]=x;
     localStorage.setItem(journal,JSON.stringify(obj));
     return ' Mentve a munkanaplóba.';
   }catch{return ' A munkanapló nem menthető ezen az eszközön.'}
 }
 function evidence(){
   const obj=records();
   if(!obj){$('#work4').textContent='A munkanapló nem olvasható. Ellenőrizd a böngésző tárhelyét.';return}
   const has=k=>Object.hasOwn(obj,k);
   const count=labs.filter((_,i)=>has('lab'+i)).length;
   const closed=periods.filter((_,i)=>has('case'+i)).length;
   $('#work4').innerHTML='<section><h2>Zárások · '+closed+' / 3</h2>'+periods.map(([m],i)=>has('case'+i)?report(i):href('company/'+i,m+' lezárása')).join('')+'<button id="export4">Napló letöltése</button>'+href('profile','Teljes mentés és offline mód')+href('studio/shelf','Saját portfólió')+'</section><section><h2>Kísérletek · '+count+' / 15</h2><p>Az utolsó helyesen megoldott beállítást őrizzük meg minden témában.</p>'+labs.map(([title,,label,,,fn,unit],i)=>{
     const x=obj['lab'+i];
     return '<article>'+href('models/'+i,title)+(x?esc(label+' · '+x+' → '+fn(x)+' '+unit):'Még nincs eredmény')+'</article>';
   }).join('')+'</section>';
   $('#export4').onclick=()=>{
     const a=document.createElement('a');
     a.href=URL.createObjectURL(new Blob(['Skolix 4.0 · Munkanapló\n'+$('#work4').innerText],{type:'text/plain;charset=utf-8'}));
     a.download='skolix-munkanaplo.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
   };
 }
 window.validEvidence=obj=>obj&&typeof obj==='object'&&!Array.isArray(obj)&&Object.entries(obj).every(([k,v])=>
   /^case[0-2]$/.test(k)?v===1:/^lab([0-9]|1[0-4])$/.test(k)&&Number.isInteger(v)&&v>0&&v<=labs[Number(k.slice(3))][3]);
 function open(p){
   const name={orbit:'Tudásprofil',models:'Kísérletek',company:'DunaTel zárás',evidence:'Munkanapló'}[p[0]];
   document.title=name+' — SKOLIX';
   main.innerHTML='<div class="eyebrow">SKOLIX / 5.0</div><h1>'+esc(name)+'</h1>'+menu()+'<div id="work4"></div>';
   ({orbit:plan,models,company,evidence})[p[0]](p[1]);
 }
 return {menu,glossary,related,open,has:id=>['orbit','models','company','evidence'].includes(id)};
};
