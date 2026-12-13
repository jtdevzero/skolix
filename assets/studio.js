'use strict';
window.Studio=function({main,items,prog,esc,link,panel,toast}){
 const $=s=>main.querySelector(s);
 const views={plan:'Tanulási terv',work:'Gyakorlótér',shelf:'Portfólió'};
 const nav=()=>'<nav class="sx sxNav" aria-label="Saját műhely">'+Object.entries(views).map(([id,t],i)=>
   '<a href="#/studio/'+esc(id)+'" '+(location.hash==='#/studio/'+id?'aria-current="page"':'')+'>'+
   PX.svg(['branch','gear','book'][i],['u','t','s'][i],2)+esc(t)+'</a>').join('')+'</nav>';
 function context(k,l){
   const i=k.leckek.indexOf(l);
   const study=$('.helper');
   const levels=[
     ['Kezdő',l.o,l.r[0]],
     ['Haladó',l.s.find(s=>s.go?.length)?.t||l.s[0].t,l.r.at(-1)],
     ['Szakértő',l.q.k,l.q.m]
   ];
   const method={
     'Minta':['Négy dobozba válogatunk. A jelzés és az ellenőrzés egyezhet vagy eltérhet.','Ha tíz jelzésből nyolc helyes, a precizitás 80%. Ha közben 16 valódi pozitív volt, a visszahívás 50%.','Vizsgáld külön a hibaköltséget és az osztályok arányát. Nulla jelzésnél a precizitás nevezője nulla, ilyenkor jelöld a mutatót nem értelmezhetőnek.'],
     'Forrás':['Gondolj egy tízfős kisbuszra. A tizenegyedik utas miatt újabb út kell.','23 elemhez tízes csomagokkal három kérés kell. Két dolgozónál az egyik kettőt, a másik egyet kezel.','A modellben a csomagok azonos idejűek. Mérj újra, ha van indulási költség, változó hálózati késés vagy közös erőforrás.'],
     'Kulcs':['Egy névjegyhez két telefonszám is tartozhat. A kapcsolás után a név kétszer jelenhet meg.','Három bal kulcsra rendre 0, 1, 2 találat érkezik. A belső illesztés 3, a bal külső 4 sort ad.','Ellenőrizd a kulcsok számosságát az illesztés előtt és után. A DISTINCT elfedhet duplikációt, és valódi, azonos értékű tételeket is összevonhat.'],
     'Terv':['A végösszeg két okból változhat. Több egységet veszel vagy más lesz az egységdíj.','10 × 5 helyett 12 × 6 a tény. Az 50 és 72 közötti híd a 12 × 5 = 60. A két hatás 10 és 12.','A 2 × 1 kölcsönhatás már szerepel a ténymennyiségen számolt díjhatásban. Ha még egyszer hozzáadod, a bontás nem egyezik a teljes eltéréssel.']
   };
   const tip=(k.id.startsWith('muhely-')?method[k.leckek[1].n[0][1]]:null)||Guide45.topic(k,l)?.slice(3);
   study.insertAdjacentHTML('beforebegin','<details class="pane levels"><summary>Magyarázat három szinten</summary>'+levels.map(([t,a,b],i)=>'<details><summary>'+esc(t)+'</summary><p>'+esc(tip?.[i]||a)+'</p><p>'+esc(b)+'</p></details>').join('')+'</details>');
   study.insertAdjacentHTML('afterend',Guide45.extra(k,l,esc));
   const prev=i&&items.find(x=>x.l===k.leckek[i-1]);
   $('.helper').insertAdjacentHTML('afterend','<div class="sx">'+(prev?link(prev,'Előzmény · '+prev.l.cim):'')+'<a href="#/studio/plan">Saját terv</a></div>');
 }
 const map=v=>v&&typeof v==='object'&&!Array.isArray(v);
 const all=(v,test)=>map(v)&&Object.entries(v).every(([k,x])=>/^[a-z0-9-]+\/[a-z0-9-]+$/.test(k)&&test(x));
 const num=x=>Number.isSafeInteger(x)&&x>=0;
 const checks={
   'skolix-javitas-v1':v=>Mastery.valid(v)&&Object.keys(v).every(id=>items.some(x=>x.id===id)),
   'skolix-evidence-v1':v=>window.validEvidence(v),
   'skolix-capstone':v=>map(v)&&Object.entries(v).every(([id,x])=>AK.karrier.some(r=>r.id===id)&&map(x)&&typeof x.text==='string'&&x.text.length<=4000&&Array.isArray(x.mark)&&x.mark.length===3&&x.mark.every(n=>typeof n==='boolean')),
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
   main.querySelector('.sxNav').insertAdjacentHTML('afterend',panel('Teljes mentés','<p>A haladás, jegyzetek, heti cél, pálya, küldetések, riportok, munkanapló és projektek együtt. A fájl személyes jegyzeteket tartalmazhat.</p><div class="sx"><button id="exportAll">Teljes mentés</button><button id="pickAll">Visszaállítás</button><input hidden type="file" id="importAll" accept=".json"></div><p role="status" id="restoreMsg"></p>'));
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
   $('#pickAll').onclick=()=>$('#importAll').click();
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
   const choices=[...new Set([...weak,...sets.map(g=>g.find(x=>!prog.done[x.id])).filter(Boolean)])].slice(0,5);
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
 // A szimulátorok kizárólag helyi mintákból dolgoznak.
 const labs=[
 ['SQL · városi forgalom','Budapest 120, Győr 80, Budapest 50. Csak a fővárost összesítsd.','WHERE város = Budapest','LIMIT 2','A LIMIT a sorrendtől függ. A WHERE a város alapján szűr.',n=>['Mennyi a SUM egy újabb '+n+' egységnyi budapesti tétellel?',170+n,'120 + 50 + '+n]],
 ['Python · lista','adat = [0, 3, None, 7]. A nulla érvényes mérés.','x is not None','bool(x)','A bool(0) hamis lenne, így elveszne egy mérés.',n=>['Hozzáfűzzük a(z) '+n+' értéket. Mennyi a megtartott mérések átlaga?',(10+n)/4,'(0 + 3 + 7 + '+n+') / 4']],
 ['Excel · terv és tény','A2 a terv, B2 a tény. Pozitív tervhez keresel relatív eltérést.','=(B2-A2)/A2','=(B2-A2)/B2','A terv a viszonyítási alap.',n=>['A2 = 200, B2 = '+(200+n)+'. Hány százalék az eltérés?',n/2,n+' / 200 × 100']],
 ['Agent · jóváhagyás','Az agent tervezetet készít. A küldést ember hagyja jóvá.','Tervezet → jóváhagyás → küldés','Tervezet → küldés → ellenőrzés','Az ellenőrzésnek a külső művelet előtt kell megtörténnie.',n=>[n+' tervezetből 3 vár és 2 elutasított. Hány küldhető?',n-5,n+' − 3 − 2']],
 ['Prompt · összehasonlítás','A két utasítás pontosságát azonos feltételek mellett vizsgálod.','Azonos tesztminta és értékelési szabály','Eltérő feladatok és modell','Ha egyszerre több feltétel változik, a különbséget nehéz az utasításnak tulajdonítani.',n=>['100 esetből A 60, B '+(60+n)+' helyes választ ad. Hány százalékpont a javulás?',n,(60+n)+' − 60']],
 ['Neuron · ReLU','A neuron súlyozott összegéhez hozzáadjuk az eltolást.','max(0, összeg + eltolás)','max(0, összeg) + eltolás','Az aktiválás a teljes bemenetet kapja.',n=>['x = '+n+', súly = 2, eltolás = −30. Mennyi a kimenet?',Math.max(0,2*n-30),'max(0, '+n+' × 2 − 30)']],
 ['RAG · találatok','A top 5 eredmény közül 3 releváns. A visszaadott lista pontossága érdekel.','3 / 5','5 / 3','A nevező a visszaadott elemek száma.',n=>['Egy új listán '+n+' találatból '+(n/2)+' releváns. Hány százalék a pontosság?',50,(n/2)+' / '+n+' × 100']],
 ['Automatizálás · köteg','Minden rekord pontosan egyszer kerül egy kötegbe. A töredéket is elküldöd.','Felfelé kerekítés','Egész rész levágása','Az utolsó, részben üres köteg is egy kérés.',n=>['Kérésenként 5 rekord fér el. Hány kérés kell '+(n+1)+' rekordhoz?',Math.ceil((n+1)/5),'Kerekítsd felfelé: '+(n+1)+' / 5']],
 ['Pénzügy · fedezet','A termék ára 90, az egységnyi változó költség 50.','Ár − változó költség','Ár + változó költség','Az egységfedezetből lehet fedezni a fix költséget.',n=>['Mennyi marad '+n+' egység és 300 fix költség után?',40*n-300,'(90 − 50) × '+n+' − 300']],
 ['Adatminőség · ismétlés','Két azonos összegű, eltérő azonosítójú rendelés érkezett.','Az egyedi rendelésazonosítót vizsgálom','Azonos összegből egyet tartok meg','Külön rendelések összege egyezhet.',n=>[n+' sorból négy pár kétszer szereplő azonosító, a többi egyedi. Hány rendelés marad?',n-4,n+' − 4']]
 ];
 function projects(){try{return JSON.parse(localStorage.getItem('skolix-projects'))||{}}catch{return {}}}
 function work(){
   const icons=['db','code','chart','robot','chat','chip','search','gear','coin','check'];
   main.insertAdjacentHTML('beforeend','<p>Helyi szimulációk · Válassz eljárást, majd számold ki az eredményt. Kódot nem futtatunk.</p><div class="sx sxLabs">'+labs.map(([name],i)=>'<button data-lab="'+i+'">'+PX.svg(icons[i],['u','t','s'][i%3],2)+esc(name)+'</button>').join('')+'</div><section class="pane" id="bench" tabindex="-1"></section>');
   const box=$('#bench');
   function start(i){
     const [title,brief,yes,no,why,task]=labs[i];
     const n=10+2*Math.floor(Math.random()*11),[q,a,hint]=task(n);
     const options=Math.random()<.5?[yes,no]:[no,yes];
     box.innerHTML='<h2>'+esc(title)+'</h2><p>'+esc(brief)+'</p>'+options.map(t=>'<button class="answer">'+esc(t)+'</button>').join('')+'<p role="status"></p>';
     main.querySelectorAll('[data-lab]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.lab===i)));
     box.focus();box.scrollIntoView({block:'nearest'});
     for(const b of box.querySelectorAll('button'))b.onclick=()=>{
       box.querySelector('p[role]').textContent=why;
       if(b.textContent!==yes)return;
       box.querySelectorAll('button').forEach(t=>t.disabled=true);
       box.insertAdjacentHTML('beforeend','<form class="calc"><label>'+esc(q)+'<input inputmode="decimal" required></label><button class="answer">Ellenőrzés</button><output></output></form>');
       const form=$('.calc');form.querySelector('input').focus();
       form.onsubmit=e=>{
         e.preventDefault();
         const t=form.querySelector('input').value.trim().replace(',','.');
         if(!/^-?\d+(\.\d+)?$/.test(t)||Number(t)!==a){form.querySelector('output').textContent='Próbáld újra · '+hint;return}
         const result=[title,brief,yes,q,hint+' = '+a].join('\n');
         const data=projects();data['lab-'+i]=result;
         let msg='A portfólióba került.';
         try{localStorage.setItem('skolix-projects',JSON.stringify(data))}catch{msg='Csak most látható, a mentés sikertelen.'}
         form.innerHTML='<p role="status">'+esc(hint+' = '+a+'. '+msg)+'</p><button class="answer" type="button">Új minta</button>';
         form.querySelector('button').onclick=()=>start(i);
       };
     };
   }
   main.querySelectorAll('[data-lab]').forEach(b=>b.onclick=()=>start(+b.dataset.lab));
 }
 function shelf(){
   let drafts={};
   try{drafts=JSON.parse(localStorage.getItem('skolix-capstone'))||{}}catch{}
   const data=projects();
   const completed=items.filter(x=>prog.done[x.id]).length;
   const points=completed*10+items.filter(x=>prog.quiz[x.id]?.ok>0).length*5;
   const level=1+Math.floor(points/100);
   const titles=['Felfedező','Építő','Kutató','Tervező','Mester'];
   const rank=Math.min(4,Math.floor(Math.sqrt(level-1)));
   const avatar=['person','gear','search','robot','chip'][rank];
   const today=new Date();
   const monday=new Date(today);monday.setDate(today.getDate()-(today.getDay()+6)%7);
   const date=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
   const days=prog.days.filter(d=>d>=date(monday)&&d<=date(today)).length;
   let goal=3;
   try{const t=localStorage.getItem('skolix-week-v1');if(/^[1-7]$/.test(t))goal=+t}catch{}
   const done=labs.filter((_,i)=>data['lab-'+i]).length;
   main.insertAdjacentHTML('beforeend',panel('Karakterlap','<div class="guide">'+PX.island(avatar,'u','target')+'<div><b>'+esc(titles[rank])+' · '+level+'. szint</b><p>'+points+' XP · '+(100-points%100)+' XP a következő szintig</p><progress aria-label="Szint" value="'+points%100+'" max="100"></progress></div></div><div class="sx"><a href="#/quest">'+(prog.days.includes(date(today))?'✓ Mai aktivitás':'Mai kihívás')+'</a><a href="#/profile">Heti cél · '+days+' / '+goal+' nap</a></div>')+
   panel('Szakmai fejlődés',AK.karrier.map(r=>{
     const list=items.filter(x=>r.k.includes(x.k.id));
     const n=list.filter(x=>prog.done[x.id]).length;
     return '<details><summary>'+esc(r.cim)+' · '+n+' / '+list.length+'</summary><ol>'+r.k.map(id=>{
       const g=list.filter(x=>x.k.id===id);
       const next=g.find(x=>!prog.done[x.id]);
       return '<li>'+link(next||g[0],(next?'':'✓ ')+g[0].k.cim)+'</li>';
     }).join('')+'</ol><a class="jump" href="#/project/'+esc(r.id)+'">'+(drafts[r.id]?.text?'Mentett projekt':'Projekt indítása')+' →</a><a class="jump" href="#/boss/'+esc(r.id)+'">Záróküldetés →</a></details>';
   }).join(''))+
   panel('Műhelynapló · '+done+' / 10','<p>Laboronként a legutóbbi sikeres megoldás marad meg ezen az eszközön.</p><div class="sx"><a href="#/studio/work">Új feladat</a>'+(done?'<button id="portfolio">Napló letöltése</button><button id="certificate">Emléklap</button>':'')+'</div>'+
   labs.map(([name],i)=>data['lab-'+i]?'<details><summary>'+PX.svg('check','t',2)+esc(name)+'</summary><p class="caseText">'+esc(data['lab-'+i])+'</p></details>':'').join('')));
   if(done){
     const rows=labs.map((_,i)=>data['lab-'+i]).filter(Boolean);
     $('#portfolio').onclick=()=>download('skolix-portfolio.txt',rows.join('\n\n'));
     $('#certificate').onclick=()=>download('skolix-emleklap.txt',['SKOLIX · Gyakorlási emléklap',date(today),done+' teljesített labor',...rows.map(t=>t.split('\n')[0]),'Önálló gyakorlás, képesítést nem igazol.'].join('\n'));
   }
 }
 function open(id){
   if(!Object.hasOwn(views,id))id='plan';
   document.title=views[id]+' — SKOLIX';
   main.innerHTML='<div class="eyebrow">SKOLIX / 4.5</div><h1>'+esc(views[id])+'</h1>'+nav();
   ({plan,work,shelf})[id]();
 }
 return {nav,open,context,backup};
};
