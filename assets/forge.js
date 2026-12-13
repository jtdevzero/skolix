'use strict';
// Szűk nyelvtanok. A szerkesztett szövegből soha nem készül végrehajtható kód.
window.Forge=function({main,esc,tab}){
 const names={sql:'SQL',python:'Python',sheet:'Táblázat',neuron:'Neuron',flow:'Folyamat',sap:'Beszerzés',dashboard:'Dashboard',agent:'Agent'};
 if(!Object.hasOwn(names,tab))tab='sql';
 main.innerHTML='<div class="eyebrow">SKOLIX / GYAKORLÁS</div><h1>Építőműhely</h1><nav class="wardNav forgeTabs">'+Object.entries(names).map(([id,t])=>'<a href="#/forge/'+esc(id)+'" '+(id===tab?'aria-current="page"':'')+'>'+esc(t)+'</a>').join('')+'</nav><section class="pane forge"><h2>'+esc(names[tab])+'</h2><div id="desk"></div><output id="result3" aria-live="polite"></output></section><a class="jump" href="#/world">← Tudásváros</a>';
 const $=s=>main.querySelector(s),desk=$('#desk'),out=$('#result3');
 const field=(id,name,n)=>'<label>'+esc(name)+'<input type="number" step="any" min="0" max="1000000" id="'+esc(id)+'" value="'+esc(n)+'"></label>';
 const val=id=>{const el=$('#'+id);if(!el.checkValidity()||!el.value.trim())throw Error('Adj meg egy számot 0 és 1 000 000 között.');return Number(el.value)};
 const run=fn=>{try{out.textContent=fn()}catch(e){out.textContent=e.message}};
 const fmt=n=>Number(n.toFixed(3)).toLocaleString('hu-HU');
 const records=[['Pest',120],['Buda',80],['Pest',50],['Buda',140],['Pest',30]];
 function code(sql){
   const initial=sql?"SELECT SUM(osszeg) FROM forgalom WHERE regio = 'Pest'":'sum(x for x in adatok if x >= 80)';
   const help=sql?"A forgalom táblából választhatsz. A SELECT után * vagy SUM(osszeg), AVG(osszeg), COUNT(*) állhat. A WHERE elhagyható. Szűrhetsz régióra vagy összegre.":"Az adatok lista az összegeket tartalmazza. Próbáld a sum, min, max vagy len függvényt. A feltétel elhagyható.";
   desk.innerHTML='<p>Helyi gyakorlónyelv · Csak a bemutatott kifejezések futnak.</p><p>'+esc(help)+'</p><div class="ledger"><b>regio</b><b>osszeg</b>'+records.map(([r,n])=>'<span>'+esc(r)+'</span><span>'+n+'</span>').join('')+'</div><label>Kifejezés<textarea id="code3" maxlength="250" rows="4" spellcheck="false">'+esc(initial)+'</textarea></label><button id="run3">Futtatás</button><button id="sample3">Másik példa</button>';
   function evaluate(){
     const q=$('#code3').value.trim().replace(/\s+/g,' ');
     const m=sql?/^select (\*|sum\(osszeg\)|avg\(osszeg\)|count\(\*\)) from forgalom(?: where (?:regio *= *'(Pest|Buda)'|osszeg *(>=|<=|>|<|=) *(\d{1,7})))?;?$/i.exec(q):
       /^(sum|min|max|len)\((?:adatok|x for x in adatok if x *(>=|<=|>|<|==) *(\d{1,7}))\)$/.exec(q);
     if(!m||(!sql&&m[1]==='len'&&m[2]))throw Error('Ez a kifejezés nem támogatott. A mintában módosítsd a feltételt vagy az összesítést.');
     const op=m[1].toLowerCase().split('(')[0],area=sql?m[2]:null,sign=m[sql?3:2],x=Number(m[sql?4:3]);
     const rows=records.filter(([r,v])=>area?r.toLowerCase()===area.toLowerCase():!sign||({'<':v<x,'>':v>x,'<=':v<=x,'>=':v>=x,'=':v===x,'==':v===x})[sign]);
     const ns=rows.map(t=>t[1]),s=ns.reduce((a,b)=>a+b,0);
     if(op==='*')return rows.map(r=>r.join(' · ')).join('\n')||'Nincs találat.';
     if(!ns.length&&!['len','count'].includes(op))return sql?'NULL':op==='sum'?'0':'Üres sorozatnak nincs szélsőértéke.';
     return 'Eredmény · '+fmt(({sum:s,count:ns.length,len:ns.length,avg:s/ns.length,min:Math.min(...ns),max:Math.max(...ns)})[op])+'\nFelhasznált sorok · '+ns.length;
   }
   $('#run3').onclick=()=>run(evaluate);
   $('#sample3').onclick=()=>{$('#code3').value=sql?'SELECT COUNT(*) FROM forgalom WHERE osszeg >= 100':'max(adatok)';run(evaluate)};
   $('#code3').oninput=()=>out.textContent='A módosítás után futtasd újra.';
   run(evaluate);
 }
 function sheet(dash){
   const names=['Január','Február','Március'];
   desk.innerHTML='<p>A terv és a tény ezer forintban. Írd át bármelyik értéket.</p><div class="grid3"><b>Hónap</b><b>A · Terv</b><b>B · Tény</b>'+names.map((t,i)=>'<span>'+esc(t)+'</span>'+['A','B'].map((c,j)=>field(c+(i+1),c+(i+1),[100,110,150,120,160,190][2*i+j])).join('')).join('')+'</div>'+
    (dash?'<label>Mutató<select id="measure"><option>Tény</option><option>Terv</option><option>Eltérés</option></select></label><div id="bars"></div>':'<label>Képlet<input id="expr" maxlength="32" value="=SUM(B1:B3)"></label><p>Próbáld ki az =A1+B1, =B2-A2, =B3/A3 vagy =SUM(A1:A3) képleteket.</p>');
   function calc(){
     if(dash)$('#bars').replaceChildren();
     const a=[1,2,3].map(i=>val('A'+i)),b=[1,2,3].map(i=>val('B'+i));
     const sum=g=>g.reduce((x,y)=>x+y,0);
     if(dash){
       const g=[b,a,b.map((v,i)=>v-a[i])][$('#measure').selectedIndex];
       const peak=Math.max(1,...g.map(Math.abs));
       $('#bars').innerHTML=g.map((v,i)=>'<p>'+esc(names[i])+' · '+esc(fmt(v))+'</p><div class="rail"><i class="'+(v<0?'negative':'positive')+'" style="width:'+Math.abs(v)/peak*50+'%"></i></div>').join('');
       return 'Összesen · '+fmt(sum(g))+' ezer Ft';
     }
     const q=$('#expr').value.toUpperCase().replace(/\s/g,'');
     const range=/^=SUM\(([AB])([123]):\1([123])\)$/.exec(q);
     if(range&&+range[2]<=+range[3])return 'Összeg · '+fmt(sum((range[1]==='A'?a:b).slice(+range[2]-1,+range[3])));
     const pair=/^=([AB][123])([+*/-])([AB][123])$/.exec(q);
     if(!pair)throw Error('Két cellával vagy egy oszlop SUM tartományával számolj.');
     const x=val(pair[1]),y=val(pair[3]);
     if(pair[2]==='/'&&!y)throw Error('Nullával nem oszthatsz.');
     return 'Eredmény · '+fmt(({'+':x+y,'-':x-y,'*':x*y,'/':x/y})[pair[2]]);
   }
   desk.oninput=()=>run(calc);run(calc);
 }
 function neuron(){
   desk.innerHTML='<p>Taníts meg egy kétbemenetű perceptront az ÉS vagy a VAGY kapcsolatra. Egy körben mind a négy mintát megkapja. Pozitív összegnél 1 a kimenet.</p><label>Feladat<select id="gate"><option>ÉS</option><option>VAGY</option></select></label><div id="signals"></div><button id="train3">Egy tanítási kör</button><button id="reset3">Alaphelyzet</button>';
   let w1=0,w2=0,b=0,n=0;
   const samples=[[0,0],[0,1],[1,0],[1,1]];
   const target=(x,y)=>$('#gate').selectedIndex?(x||y):(x&&y);
   const predict=(x,y)=>Number(w1*x+w2*y+b>0);
   function draw(){
     let hits=0;
     $('#signals').innerHTML=samples.map(([x,y])=>{
       const v=predict(x,y),t=target(x,y);
       hits+=Number(v===t);
       return '<div class="signal">'+x+' · '+y+' → '+v+' / cél '+t+icon(v===t?'check':'warn')+'</div>';
     }).join('');
     out.textContent=n+'. kör · '+hits+'/4 helyes\nSúlyok '+w1+' és '+w2+' · eltolás '+b+'\nMinden hibánál a cél és a becslés különbségével korrigáljuk az eltolást, az aktív bemenetek súlyait ugyanennyivel módosítjuk.';
   }
   $('#train3').onclick=()=>{for(const [x,y] of samples){const e=target(x,y)-predict(x,y);w1+=e*x;w2+=e*y;b+=e}n++;draw()};
   $('#gate').onchange=$('#reset3').onclick=()=>{w1=w2=b=n=0;draw()};draw();
 }
 function icon(t){return PX.svg(t,t==='warn'?'s':'t',2)}
 function pipeline(agent){
   const steps=agent?['Kérdés','Forráskeresés','Tervezet','Ellenőrzés','Jóváhagyás','Átadás']:['Import','Duplák kiszűrése','Összegzés','Ellenőrzés','Átadás'];
   const chain=[];
   desk.innerHTML='<p>'+esc(agent?'A helyi agent egy számlatételről készít választervet. Válassz sorrendet és ellenőrizd az átadást.':'Három tétel érkezik. A12 = 120, B31 = 80, A12 = 120. Az első tétel ismétlődik. Építs folyamatot a 200 pontos kontrollösszeghez.')+'</p><div class="parts">'+steps.map((_,j)=>{const i=(j+2)%steps.length;return '<button data-piece="'+i+'">'+esc(steps[i])+'</button>'}).join('')+'</div><ol id="chain3"></ol><button id="test3">Szimuláció</button><button id="erase">Törlés</button>';
   function draw(){
     $('#chain3').innerHTML=chain.map((i,j)=>'<li><b>'+esc(steps[i])+'</b><button aria-label="Előrébb" data-up="'+j+'" '+(j?'':'disabled')+'>↑</button><button aria-label="Kivétel" data-cut="'+j+'">×</button></li>').join('');
     for(const b of desk.querySelectorAll('[data-piece]'))b.disabled=chain.includes(+b.dataset.piece);
     out.textContent=chain.length+' / '+steps.length+' modul';
   }
   desk.onclick=e=>{
     const b=e.target.closest('button');if(!b)return;
     const {piece,up,cut}=b.dataset;
     if(piece!=null)chain.push(+piece);
     else if(cut!=null)chain.splice(+cut,1);
     else if(+up>0)chain.splice(+up-1,0,chain.splice(+up,1)[0]);
     else if(b.id==='erase')chain.length=0;
     else if(b.id==='test3'){
       const trace=agent?['Mi az A12 összege?','A12 · 120 pont','A tétel 120 pont.','Egyezik a forrással.','A szimulált ellenőr jóváhagyta.','Helyi válasz kész.']:['3 sor · 320','2 sor · 200','Összeg 200','Egyezik a kontrollal.','Ellenőrzött összeg átadva.'];
       const log=[];
       for(let j=0;j<steps.length;j++){
         if(chain[j]!==j){log.push('Megállt. A következő szükséges lépés: '+steps[j]);break}
         log.push((j+1)+'. '+trace[j]);
       }
       out.textContent=log.join('\n');return;
     }
     draw();
   };draw();
 }
 function sap(){
   desk.innerHTML='<p>Fiktív ERP-gyakorlat. A megrendelés, a beérkezés és a számla egyezését vizsgáljuk, eltérési tolerancia nélkül.</p>'+field('order3','Megrendelt darab',50)+field('arrived3','Beérkezett darab',45)+field('billed3','Számlázott darab',50)+field('price3','Egységár pontban',8);
   function check(){
     const a=val('order3'),b=val('arrived3'),c=val('billed3'),d=val('price3');
     if(![a,b,c].every(Number.isInteger)||!a||!d)throw Error('Pozitív rendelést és árat, illetve egész darabszámokat adj meg.');
     return 'Számlaérték · '+fmt(c*d)+' pont\nEltérés a beérkezéshez képest · '+fmt((c-b)*d)+' pont\n'+(a===b&&b===c?'Egyező bizonylatok.':'Egyeztetés szükséges. Ellenőrizd a szállítólevelet és a rendelést.');
   }
   desk.oninput=()=>run(check);run(check);
 }
 ({sql:()=>code(true),python:()=>code(false),sheet:()=>sheet(false),dashboard:()=>sheet(true),neuron,flow:()=>pipeline(false),agent:()=>pipeline(true),sap})[tab]();
};
