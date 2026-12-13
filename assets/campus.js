'use strict';
window.SkolixCampus=function({main,items,prog,esc,link,toast,dueList}){
 const roles=AK.karrier;
 const get=s=>main.querySelector(s);
 const read=(k,fallback)=>{try{return JSON.parse(localStorage.getItem('skolix-'+k))??fallback}catch{return fallback}};
 const save=(k,v)=>{try{localStorage.setItem('skolix-'+k,JSON.stringify(v))}catch{toast('A böngésző nem tudta menteni a beállítást.')}};
 const selected=()=>roles.find(r=>r.id===read('career',''))||roles[0];
 const routeItems=r=>r.k.flatMap(id=>items.filter(x=>x.k.id===id));
 const next=r=>routeItems(r).find(x=>!prog.done[x.id]);
 const names={mentor:'Perzival',builder:'Agentépítő',play:'AI-játszótér',career:'Karrierutak',boss:'Záróküldetés'};
 const icons={mentor:'robot',builder:'gear',play:'chip',career:'building',boss:'target'};
 const door=id=>'<a href="#/'+id+'">'+PX.svg(icons[id],'u',2)+'<span>'+esc(names[id])+'</span></a>';
 const menu=()=>'<nav class="campmenu" aria-label="Műhelyek">'+['mentor','builder','play','career'].map(door).join('')+'</nav>';
 function city(activeRole=selected()){
   const path='M200 45 366 128 200 211 34 128Z M117 86.5 283 169.5 M117 169.5 283 86.5';
   let h='<svg class="skyline" viewBox="0 0 400 258" role="img" aria-label="Tudásváros öt szakmai negyeddel"><path fill="#94a3b8" d="M6 130 200 33 394 130v14L200 241 6 144Z"/><path fill="#e2e8f0" stroke="#334155" stroke-width="2" d="M6 130 200 33 394 130 200 227Z"/>';
   h+='<path d="'+path+'" stroke="#64748b" stroke-width="12" stroke-linejoin="round" fill="none"/><path d="'+path+'" stroke="#f8fafc" stroke-dasharray="5 6" stroke-width="2" fill="none"/>';
   function block(x,y,w,z,color){
     return '<g transform="translate('+x+' '+y+')" stroke="#0f172a" stroke-linejoin="round" stroke-width="1.5"><path d="M-'+w+' 0 0 '+w/2+' '+w+' 0v-'+z+'L0 -'+(z+w/2)+' -'+w+' -'+z+'Z" fill="'+color+'"/><path fill="#f1f5f9" opacity=".34" d="M0 '+w/2+'l'+w+' -'+w/2+'v-'+z+'l-'+w+' '+w/2+'Z"/><path fill="#f8fafc" d="M-'+w+' -'+z+'l'+w+' -'+w/2+' '+w+' '+w/2+' -'+w+' '+w/2+'Z"/></g>';
   }
   for(const [x,y] of [[85,129],[321,129],[157,178],[253,178],[155,79],[242,79],[136,124],[263,124]]){
     h+=block(x,y,3,10,'#b7791f')+block(x,y-8,8,10,'#007554')+block(x,y-18,5,6,'#16a577');
   }
   const sites=[[200,78,33],[114,112,25],[287,112,26],[111,164,29],[287,164,24],[200,192,42]];
   sites.forEach(([x,y,z],i)=>{
     if(i<5){
       const list=routeItems(roles[i]);
       const ratio=list.filter(t=>prog.done[t.id]).length/Math.max(1,list.length);
       z+=Math.round(12*ratio);
       if(ratio===1)h+=block(x+29,y,7,26,'#ca8a04');
     }
     const active=i===5||roles[i]===activeRole;
     const color=['#0647b5','#007553','#97143e','#0647b5','#007553','#97143e'][i];
     h+=block(x,y,33,6,active?'#e7ac19':'#94a3b8');
     h+=block(x-13,y-8,13,z*.67,color)+block(x+12,y-8,14,z*.86,color)+block(x,y,18,z,color);
     for(let j=7;j<z-2;j+=8)for(let k=0;k<3;k++)h+='<rect x="'+(x-15+k*5)+'" y="'+(y-z+j+k*2)+'" width="3" height="4" fill="'+(j===15?'#ffd95a':'#f8fafc')+'"/>';
     h+='<g class="beacon">'+PX.rects(['chip','chart','db','factory','server','robot'][i],['u','a','s','u','a','s'][i],2,x-12,y-z-21)+'</g>';
   });
   h+='<g class="courier"><rect x="-6" y="-5" width="12" height="10" fill="#ffce46" stroke="#0f172a" stroke-width="2"/><path d="M-5 -4 0 0 5 -4" stroke="#0f172a" fill="none"/></g>';
   return '<div class="art districtMap">'+h+'</svg>'+sites.map(([x,y],i)=>{
     const role=i===5?null:roles[i],name=role?role.cim:'Perzival',url=role?'career/'+role.id:'mentor';
     return '<a class="districtLink" href="#/'+esc(url)+'" aria-label="'+esc(name)+'" title="'+esc(name)+'" style="left:'+x/4+'%;top:'+((y-19)/2.58)+'%"></a>';
   }).join('')+'</div>';
 }
 function card(r){
   const list=routeItems(r),pending=next(r),count=list.filter(x=>prog.done[x.id]).length;
   return '<div class="rolecard"><div class="eyebrow">'+esc(r.cim)+' · '+count+' / '+list.length+'</div><p>'+esc(r.leiras)+'</p><progress aria-label="Elvégzett leckék" value="'+count+'" max="'+list.length+'"></progress>'+
     (pending?link(pending,'Következő · '+pending.l.cim):'<b>Végigjártad az útvonalat!</b>')+
     '<a class="jump" href="#/project/'+esc(r.id)+'">Önálló záróprojekt →</a><a class="jump" href="#/boss/'+esc(r.id)+'">'+(read('boss-'+r.id,false)?'★ Teljesítve · újra':'Záróküldetés')+' →</a></div>';
 }
 function career(id){
   const r=roles.find(x=>x.id===id)||selected();
   main.insertAdjacentHTML('beforeend','<section class="pane campus">'+city(r)+'<nav class="choices">'+roles.map(x=>'<a '+(x===r?'aria-current="page"':'')+' href="#/career/'+esc(x.id)+'">'+esc(x.cim)+'</a>').join('')+'</nav>'+card(r)+'<button class="answer" id="pickRole">'+(read('career','')===r.id?'✓ Ez az én utam':'Ezt az utat választom')+'</button><a class="jump" href="#/atlas/'+esc(r.id)+'">Az útvonal térképe →</a></section>');
   get('#pickRole').onclick=()=>{save('career',r.id);if(read('career','')===r.id){get('#pickRole').textContent='✓ Ez az én utam';get('.districtMap').outerHTML=city(r)}};
 }
 const missions=[
 ['A díjcsomagokat ajánló agent két eltérő árat ad. Hozd helyre a folyamatot.','A régi árlista jobb találat.','A kérdés dátumára érvényes forrásokat szűröm','A hosszabb árlistát használom','A dátum dönti el, melyik ajánlat él.','Nincs érvényes ár.','Jelzem a hiányt','A lejárt árat ígérem','Igazolt ár nélkül az ajánlat félrevezetne.','Mivel ellenőrzöd a javítást?','Korábban elrontott és új kérdésekkel','Csak a bemutatott mintával','Az új esetek az általánosítást mérik.'],
 ['A márciusi terv 500. A kivonatban 660 szerepel, ebből 120 megismételt tétel.','Mennyi a tiszta tény?','540','660','A többletsort egyszer kivonjuk.','Mekkora az eltérés a tervhez képest?','+8%','+32%','A negyvenet ötszázzal osztjuk.','A vezető a kampány eredményét kérdezi.','Külön vizsgálatot kérek az okról','A teljes eltérést a kampánynak tulajdonítom','Terv és tény önmagában nem bizonyít okot.'],
 ['A termékriportban megugrott a rendelések száma. Egy vevőnek három rendelése és két címe van.','Hány sort ad az ügyfél szerinti kapcsolás?','6','3','Mindhárom rendeléshez két cím csatlakozik.','Mi alapján számolsz vásárlásokat?','Egyedi rendeléskulcs','Kapcsolás utáni sorok','Egy kulcs több címsorban is szerepel.','Mivel ellenőrzöd az eredményt?','Összevetem a rendelési forrással','A nagyobb számot használom','Az önálló forrás ellenőrzési alap.'],
 ['A beszerzés tíz dobozra szól, dobozonként öt darabbal. Csak 45 darab érkezett.','Hány darab a teljes rendelés?','50','10','Egységváltáskor szorzunk.','Mekkora a hiány?','5 darab','5 doboz','Az ötvenből negyvenötöt vettek át.','Ötven darabos számla érkezik.','Kivizsgálom az eltérést','Felveszek egy fiktív átvételt','A bizonylatnak a valós mozgást kell követnie.'],
 ['A portál három példánya egyenként percenként 80 üzenetet fogad. A terhelés 260 üzenet percenként.','Mekkora a névleges kapacitás?','240','260','A három példány teljesítményét összeadjuk.','Mennyivel nő öt perc alatt a sor, ha nincs elveszett üzenet?','100 üzenettel','20 üzenettel','Ötször húsz a lemaradás.','A negyedik példány elindult. Mit figyelsz?','A sor hosszát és a válaszidőt','Csak az indulási üzenetet','A kapacitás hatását méréssel igazoljuk.']
 ];
 missions.push(
 ['Egy importban 104 sor érkezik tízes csomagokban.','Hány csomag kell?','11','10','Az utolsó négy sor is kér egy csomagot.','Két rekord hibás. Hány sikeres?','102','104','A hibás sorokat levonjuk.','Mit ismételj?','A két hibásat javítás után','Mindet ellenőrzés nélkül','Az ismételt írás másolatokat hozhat létre.'],
 ['Három termékhez négy törzsrekordot találtál. Egy cikkszám kétszer szerepel.','Melyik mezőt vizsgálod?','Cikkszám','Megnevezés hossza','A kapcsolat kulcsa a cikkszám.','Egy-egy eladás kapcsolása hány sort ad, ha minden cikkszám illeszkedik?','4','3','Egy eladás két párt kap.','Mi előzi meg a publikálást?','Kulcsjavítás és forrásösszeg egyeztetése','A többletsor elrejtése','Az összesítőnek újra egyeznie kell.'],
 ['Öt rendelésből három azonos időponttal érkezett. Az import kettő után leáll.','Mi teszi egyértelművé a sorrendet?','Időpont és egyedi kulcs','Csak időpont','A kulcs oldja fel a holtversenyt.','Két sikeres írás után mennyi maradt?','3','5','A mentett kettő már kész.','Mikor léptethető az ellenőrzőpont?','Sikeres mentéssel együtt','Olvasás előtt','Így nem marad ki mentetlen sor.'],
 ['Egy tesztkivonatban három hívás van, 30, 60 és 90 másodperc. A középső ismét megérkezik.','Mi alapján szűrsz?','Rekordazonosító','Hossz','Külön hívások lehetnek azonos hosszúak.','Hány másodperc marad?','180','240','30 + 60 + 90.','Másodpercenként két pont a díj. Mennyi összesen?','360','480','A tiszta mennyiséget szorozzuk kettővel.'],
 ['Egy utas hálózat nélkül is megnyitná tegnapi leckéjét.','Mit készíts elő?','A lecke és helyi erőforrásai','Csak az ikon','A szöveg és a motor is szükséges.','Mit jelezz kapcsolat nélkül?','Az utolsó frissítés idejét','Mindig friss adatot ígérj','A másolat elavulhat.','Mi igazolja a működést?','Offline újratöltés és navigáció','Csak az első online megnyitás','Az újratöltés mutatja meg a hiányzó fájlokat.'],
 ['Az A csoportban 100-ból 20, a B csoportban 200-ból 50 ember végez.','Mennyi B aránya?','25%','50%','50 osztva 200-zal.','Mekkora az eltérés?','5 százalékpont','30 százalékpont','25 mínusz 20.','Mi kell a döntéshez?','Bizonytalanság és a kiosztás vizsgálata','Elég az abszolút darabszám','Eltérő méretű csoportokat hasonlítunk.'],
 ['Tíz jelzésből nyolc helyes, két valódi pozitív kimaradt.','Hány téves jelzés van?','2','8','Tízből nyolc helyes.','Mekkora a visszahívás?','80%','100%','8 / (8 + 2).','Mit vizsgálj még?','A nem jelzett eseteket is','Csak a helyes jelzéseket','Kimaradás a nem jelzettek közt lehet.']
 );
 function boss(id){
   const r=roles.find(x=>x.id===id)||selected(),m=missions[roles.indexOf(r)];
   main.insertAdjacentHTML('beforeend','<section class="pane"><div class="eyebrow">'+esc(r.cim)+'</div><p>'+esc(m[0])+'</p><div id="mission"></div></section>');
   const box=get('#mission');let stage=0,mistakes=0;
   function show(){
     if(stage===3){
       save('boss-'+r.id,true);
       box.innerHTML='<h2>★ Küldetés teljesítve</h2><p>Három helyes döntés · '+mistakes+' javítás</p><a class="jump" href="#/career">Vissza a pályákhoz →</a>';return;
     }
     const i=1+stage*4;
     box.innerHTML='<h2>'+(stage+1)+' / 3 · '+esc(m[i])+'</h2>'+(Math.random()<.5?[1,2]:[2,1]).map(j=>'<button class="answer" data-option="'+j+'">'+esc(m[i+j])+'</button>').join('')+'<p role="status"></p><button hidden id="continueMission">Tovább →</button>';
     box.querySelectorAll('[data-option]').forEach(b=>b.onclick=()=>{
       const ok=b.dataset.option==='1';
       box.querySelector('[role=status]').textContent=(ok?'Helyes. ':'Próbáld újra. ')+m[i+3];
       if(!ok){mistakes++;return}
       box.querySelectorAll('[data-option]').forEach(x=>x.disabled=true);
       const advance=get('#continueMission');advance.hidden=false;advance.focus();advance.onclick=()=>{stage++;show()};
     });
   }
   show();
 }
 const stop=new Set('a az es hogy egy mi mit van mikor mint vagy is ha hogyan miert ez melyik amikor mihez kell lehet azt meg csak nem milyen hogyha kerlek'.split(' '));
 const words=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').split(/[^a-z0-9]+/).filter(w=>w.length>1&&!stop.has(w));
 let index;
 function search(query){
   if(!index){
     const rows=items.map(x=>({x,t:new Set(words(x.l.cim)),s:new Set(words(x.l.o+' '+x.l.r.join(' ')+' '+x.l.s.map(y=>y.t).join(' ')))}));
     const freq=new Map();
     rows.forEach(row=>row.s.forEach(w=>freq.set(w,(freq.get(w)||0)+1)));
     index={rows,freq};
   }
   const tokens=[...new Set(words(query))].slice(0,14);
   return index.rows.map(({x,t,s})=>{
     let score=0;
     for(const w of tokens){
       const weight=Math.log(1+items.length/(1+(index.freq.get(w)||0)));
       if(t.has(w))score+=5*weight;
       if(s.has(w))score+=weight;
       if(w.length>=5&&!t.has(w)&&[...t].some(a=>a.length>=4&&(a.startsWith(w)||w.startsWith(a))))score+=2;
     }
     return {x,score};
   }).filter(r=>r.score>0).sort((a,b)=>b.score-a.score).slice(0,3);
 }
 function mentor(){
   const role=selected(),due=dueList().length;
   main.insertAdjacentHTML('beforeend','<section class="pane"><div class="guide">'+PX.island('robot','a','target')+'<p>A tananyag szövegében keresek. A válaszok a tananyagból származnak. A kérdésed itt marad a böngészőben.</p></div><form id="ask"><label for="topic">Mit szeretnél megérteni?</label><input id="topic" maxlength="160" placeholder="Hogyan működik a RAG?" required><button class="answer">Keress magyarázatot →</button></form><div id="found" aria-live="polite"></div></section><section class="pane"><h2>Mai javaslatom</h2>'+(due?'<a class="jump" href="#/ismetles">'+due+' kérdés vár ismétlésre →</a>':'')+card(role)+'<a href="#/career" class="jump">Másik pályát választok →</a></section>');
   get('#ask').onsubmit=e=>{
     e.preventDefault();const hits=search(get('#topic').value);
     get('#found').innerHTML=hits.map(({x})=>'<article>'+link(x)+'<p>'+esc(x.l.r[0])+'</p><small>'+esc(x.k.cim)+'</small></article>').join('')||'<p>Nincs találat. Próbálj egy rövidebb kulcsszót, például „memória”.</p>';
   };
 }
 // Multinomiális naiv Bayes, Laplace-simítással. A modell minden új példánál újratanul.
 function classify(samples,query){
   const vocab=new Set(samples.flatMap(([t])=>words(t)));
   const tokens=words(query).filter(w=>vocab.has(w));
   const scores=[0,1].map(label=>{
     const training=samples.filter(x=>x[1]===label);
     const bag=training.flatMap(([t])=>words(t));
     return Math.log(training.length/samples.length)+tokens.reduce((sum,w)=>sum+Math.log((1+bag.filter(x=>x===w).length)/(bag.length+vocab.size)),0);
   });
   const p=1/(1+Math.exp(scores[1]-scores[0]));
   return {tokens,p};
 }
 function play(){
   const modes=['Tanítható modell','Prompt','Memória','RAG','MCP'];
   const examples=[['magas számla díj',0],['hibás számla befizetés',0],['lassú internet kapcsolat',1],['szakadozik a hálózat internet',1]];
   main.insertAdjacentHTML('beforeend','<div class="districts">'+modes.map((name,i)=>'<button data-mode="'+i+'">'+esc(name)+'</button>').join('')+'</div><section class="pane" id="experiment"></section>');
   const box=get('#experiment');
   let memory='';
   function mode(i){
     main.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(i===+b.dataset.mode)));
     const [caption,defaultText]=[
      ['Tanítsd a modellt a saját mintáiddal. A példák a játszótér elhagyásakor törlődnek.','lassú internet'],
      ['Fogalmazz meg egy feladatot. Figyeld meg, mit tesz hozzá a három kapcsoló.','Foglalj össze egy havi riportot.'],
      ['Rögzíts egy fiktív preferenciát, majd próbálj ki egy második kérést.','Rövid válaszokat kérek.'],
      ['Változtasd a keresést. A találatok a helyi tananyagból érkeznek.','számla'],
      ['A mintakérés eszközt és jogosultságot igényel. A szimulátor nem módosít adatot.','DT-41']
     ][i];
     const checks=[[],['Címzett · pénzügyi vezető','Forma · három mondat','Korlát · csak igazolt adat'],['Korábbi emlék használata'],['Forrásrészlet beillesztése'],['Módosítás az olvasás helyett','Írási jogosultság','Jóváhagyás']][i];
     box.innerHTML='<h2>'+esc(modes[i])+'</h2><p>'+esc(caption)+'</p><label for="example">Mintabemenet</label><input id="example" maxlength="140" value="'+esc(defaultText)+'">'+checks.map((t,j)=>'<label class="switch"><input type="checkbox" '+(j===0&&i!==4?'checked':'')+'>'+esc(t)+'</label>').join('')+'<div role="status" id="result"></div>'+
       (i===0?'<p>Tanítópélda hozzáadása a fenti szöveggel</p><div class="districts"><button data-train="0">Számlázás</button><button data-train="1">Hálózat</button></div><details><summary>Tanítóminta és módszer</summary><p>Multinomiális naiv Bayes. Az osztályokban előforduló szavak gyakoriságát hasonlítja össze. A kis mintán kapott érték szemléltető modellpontszám.</p><ul id="samples"></ul></details>':i===2?'<button id="remember">Megjegyzem</button> <button id="forget">Elfelejtem</button>':'');
     const input=get('#example');
     function update(){
       const text=input.value.trim(),flags=[...box.querySelectorAll('[type=checkbox]')].map(b=>b.checked);
       let out='';
       if(!i){
         const {tokens,p}=classify(examples,text);
         out='<b>'+examples.length+' tanítópélda</b><p>'+(tokens.length?'Ismert szavak · '+esc(tokens.join(', ')):'Nincs ismert szó. Taníts új példát!')+'</p>'+
           (tokens.length?['Számlázás','Hálózat'].map((name,j)=>'<label>'+name+' · '+Math.round((j?1-p:p)*100)+'%<progress max="1" value="'+(j?1-p:p)+'"></progress></label>').join(''):'');
         get('#samples').innerHTML=examples.map(([t,l])=>'<li>'+esc(t)+' → '+(l?'Hálózat':'Számlázás')+'</li>').join('');
       }else if(i===1)out=esc([text,...['A pénzügyi vezetőnek írsz.','Legfeljebb három mondatot írj.','Csak a kivonattal igazolható adatokat használd.'].filter((_,j)=>flags[j])].join(' '));
       else if(i===2)out='Modellbemenet · '+esc([flags[0]?memory:'',text].filter(Boolean).join(' / '))+'<p>'+(memory?'Emlék tárolva ezen a lapon.':'A memóriatár üres.')+'</p>';
       else if(i===3){const hit=search(text)[0];out='Kérdés · '+esc(text)+(flags[0]&&hit?link(hit.x)+'<p>'+esc(hit.x.l.r[0])+'</p>':'<p>Nincs csatolt forrás.</p>')}
       else out=esc((flags[0]?'update':'read')+'('+text+') → '+(!/^DT-\d+$/.test(text)?'Hibás azonosító':flags[0]&&!flags[1]?'Írás megtagadva':flags[0]&&!flags[2]?'Jóváhagyásra vár':'Engedélyezett mintahívás'));
       get('#result').innerHTML=out;
     }
     box.oninput=update;
     box.querySelectorAll('[data-train]').forEach(b=>b.onclick=()=>{
       if(!words(input.value).length||examples.length>=100){toast('Adj meg szavakat. Legfeljebb 100 példa használható.');return}
       examples.push([input.value,+b.dataset.train]);update();
     });
     if(i===2){get('#remember').onclick=()=>{memory=input.value;input.value='Mi az agent?';update()};get('#forget').onclick=()=>{memory='';update()}}
     update();
   }
   main.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>mode(+b.dataset.mode));mode(0);
 }
 function builder(){
   const blocks=[
     ['Kérés','mail','Ügyfélkód és cél beolvasása'],
     ['Keresés','search','A mintatárból kikeresi a kódot'],
     ['Ellenőrzés','shield','Ellenőrzi a találat és az összeg meglétét'],
     ['Összegzés','robot','Összeállítja a rövid választ'],
     ['Átadás','person','Átadja a választ az ügyintézőnek']
   ];
   const chain=[0,1,3,4];
   const db={'DT-41':540,'DT-52':0};
   main.insertAdjacentHTML('beforeend','<section class="pane builder"><p>A számlázó agentből hiányzik egy lépés. Válassz elemet a beszúráshoz, majd futtasd a folyamatot. A vonalak a sorrendet mutatják.</p><label>Mintakérés<select id="ticket"><option>DT-41</option><option>DT-52</option><option>DT-99</option></select></label><div class="districts" id="palette"></div><div id="chain"></div><button id="runFlow">▶ Futtatás</button> <button id="clearFlow">Új terv</button><div role="status" id="trace"></div></section>');
   const trace=get('#trace');
   function paint(){
     trace.replaceChildren();
     get('#palette').innerHTML=blocks.map(([name],i)=>chain.includes(i)?'':'<button data-insert="'+i+'">+ '+esc(name)+'</button>').join('');
     get('#chain').innerHTML=chain.map((i,j)=>'<div class="module">'+PX.island(blocks[i][1],['u','s','a','a','u'][i],'plain')+'<span><b>'+(j+1)+'. '+esc(blocks[i][0])+'</b><small>'+esc(blocks[i][2])+'</small></span><div>'+[['↑','Fel'],['↓','Le'],['×','Kivétel']].map(([symbol,label],n)=>'<button data-op="'+n+'" aria-label="'+esc(label+' · '+blocks[i][0])+'" '+((n===0&&!j)||(n===1&&j===chain.length-1)?'disabled':'')+'>'+symbol+'</button>').join('')+'</div></div>').join('');
     main.querySelectorAll('[data-insert]').forEach(b=>b.onclick=()=>{chain.push(+b.dataset.insert);paint()});
     main.querySelectorAll('.module').forEach((el,j)=>el.querySelectorAll('button').forEach(b=>b.onclick=()=>{
       const op=Number(b.dataset.op),dest=j+(op===0?-1:1);
       const [value]=chain.splice(j,1);if(op!==2)chain.splice(dest,0,value);paint();
       (op===2?get('[data-insert="'+value+'"]'):main.querySelectorAll('.module')[dest].querySelector('button:not(:disabled)')).focus();
     }));
   }
   get('#clearFlow').onclick=()=>{chain.length=0;paint()};
   get('#ticket').onchange=paint;
   get('#runFlow').onclick=()=>{
     const code=get('#ticket').value;
     let output='',step=0;
     const log=[];
     main.querySelectorAll('.module').forEach(el=>el.classList.remove('fault','pass'));
     for(const i of chain){
       const el=main.querySelectorAll('.module')[step];
       if(i!==step){el.classList.add('fault');break}
       if(i===2&&!Object.hasOwn(db,code)){el.classList.add('fault');output='Nincs ilyen ügyfél. Összeg nélkül megállt az átadás.';break}
       el.style.setProperty('--delay',step*240+'ms');el.classList.add('pass');
       log.push([code,Object.hasOwn(db,code)?'Találat':'Üres találat','Érvényes összeg',String(db[code])+' eFt','Átadva az ügyintézőnek'][step++]);
     }
     if(!output)output=step===5?'Sikeres próba · '+code+' · '+db[code]+' eFt':'Megállt. A következő szükséges lépés · '+blocks[step][0];
     trace.innerHTML='<b>'+esc(output)+'</b><p>'+esc(log.join(' → '))+'</p>';
   };
   paint();
 }
 const pages={mentor,play,career,boss,builder};
 return {menu,city,selected,routeItems,names,open(p){
   document.title=names[p[0]]+' — SKOLIX';
   main.innerHTML='<div class="eyebrow">SKOLIX / 4.5</div><h1>'+esc(names[p[0]])+'</h1>';
   pages[p[0]](p[1]);main.insertAdjacentHTML('beforeend',menu());
 }};
};
