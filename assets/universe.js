'use strict';
window.Universe=function({main,items,prog,esc,link,panel}){
 const $=s=>main.querySelector(s);
 const districts=[
  ['AI-negyed','robot','#0647b5',[0,11,5],'neuron','A bemenettől az ellenőrzött döntésig.'],
  ['Üzleti negyed','coin','#97143e',[1,3,10],'sheet','Költség, bizonylat és termékdöntés.'],
  ['Adatváros','db','#007553',[2,6,7],'sql','Nyers sorokból ellenőrizhető mutatók.'],
  ['Technológiai park','server','#6840a0',[4,8,9],'flow','Hálózatok, szolgáltatások és működtetés.']
 ];
 const paths=AK.karrier;
 const lessons=r=>r.k.flatMap(id=>items.filter(x=>x.k.id===id));
 const complete=x=>!!prog.done[x.id];
 const read=(k,f)=>{try{return JSON.parse(localStorage.getItem('skolix-'+k))??f}catch{return f}};
 const percent=g=>Math.round(g.filter(complete).length*100/g.length);
 const icon=(name,i)=>PX.svg(name,['u','s','t','a'][i%4],2);
 const door=()=>'<a class="portal" href="#/world">'+PX.island('globe','t','target')+'<span><small>SKOLIX UNIVERZUM</small><strong>Fedezd fel a várost</strong>4 negyed · 12 pálya · 100 jelvény</span><b>→</b></a>';
 function city(selected){
   const points=[[202,81],[109,141],[295,141],[202,200]];
   let h='<div class="city3"><svg viewBox="0 0 404 250" aria-hidden="true"><path fill="#cbd5e1" stroke="#334155" stroke-width="2" d="M6 138 202 40 398 138v10L202 246 6 148Z"/><path fill="#f1f5f9" stroke="#334155" stroke-width="2" d="M6 138 202 40 398 138 202 236Z"/>';
   for(let i=1;i<12;i++){
     const a=196*i/12;
     h+='<path stroke="#cbd5e1" d="M'+(6+a)+' '+(138-a/2)+'l196 98M'+(398-a)+' '+(138-a/2)+'l-196 98"/>';
   }
   const road='M55 113L255 213M149 213L349 113M55 163L255 63M149 63L349 163';
   h+='<path stroke="#64748b" stroke-width="11" d="'+road+'"/><path stroke="#f8fafc" stroke-dasharray="4 5" d="'+road+'"/>';
   for(const [x,y] of [[47,137],[69,144],[355,133],[337,143],[150,97],[259,98],[153,173],[249,174],[125,192],[279,192]]){
     h+='<g transform="translate('+x+' '+y+')"><path d="M0 0v-9" stroke="#334155" stroke-width="3"/><path fill="#007553" stroke="#064e3b" d="M-7 -6h14l-7 -17Z"/></g>';
   }
   function block(x,y,w,z,c){
     return '<g transform="translate('+x+' '+y+')" stroke="#0f172a" stroke-width="1.4" stroke-linejoin="round"><path fill="'+c+'" d="M-'+w+' 0l'+w+' '+w/2+' '+w+' -'+w/2+'v-'+z+'l-'+w+' -'+w/2+' -'+w+' '+w/2+'Z"/><path fill="#f8fafc" opacity=".3" d="M0 '+w/2+'l'+w+' -'+w/2+'v-'+z+'l-'+w+' '+w/2+'Z"/><path fill="#f8fafc" d="M-'+w+' -'+z+'l'+w+' -'+w/2+' '+w+' '+w/2+' -'+w+' '+w/2+'Z"/></g>';
   }
   // Központi átszállóhely, a kiválasztott negyed felé induló csomaggal.
   const [tx,ty]=points[selected];
   h+='<path d="M202 138L'+tx+' '+ty+'" stroke="#1546b8" stroke-dasharray="4 4" stroke-width="3"/>';
   h+=block(202,141,16,6,'#1546b8')+block(202,135,9,8,'#c68a12');
   h+='<g class="courier4" style="--dx:'+(tx-202)*.54+'px;--dy:'+(ty-138)*.54+'px"><path fill="#f3bc32" stroke="#334155" stroke-width="1.5" d="M196 117h12v10h-12zM196 117l6 5 6-5"/></g>';
   points.forEach(([x,y],i)=>{
     const [,sym,c,rs]=districts[i];
     const pct=percent([...new Set(rs.flatMap(n=>lessons(paths[n])))]);
     const z=21+Math.floor(pct/8);
     h+=block(x,y,44,6,i===selected?'#e7ac19':c);
     if(i===0){
       h+=block(x-20,y-8,14,16,c)+block(x+20,y-8,14,16,c)+block(x,y,19,z+4,c);
       h+='<path d="M184 66v-9m36 9v-9" stroke="#0f172a" stroke-width="3"/>';
     }else if(i===1){
       h+=block(x-16,y-10,17,z+7,c)+block(x+17,y-8,16,z-5,c)+block(x,y+3,18,z,c);
     }else if(i===2){
       for(let j=0;j<4;j++)h+=block(x,y-2-j*z/3,23,5,c);
     }else{
       h+=block(x-21,y-9,12,z-2,c)+block(x+21,y-9,12,z-2,c)+block(x,y,17,z,c);
       for(let j=0;j<3;j++)h+='<path d="M188 '+(y-3-j*5)+'l11 5" stroke="#f8fafc" stroke-width="2"/>';
     }
     if(i!==3)for(let j=0;j<3;j++)h+='<path d="M'+(x+3)+' '+(y+3-j*5)+'l12 -6" stroke="#ffd04b" stroke-width="2"/>';
     h+=PX.rects(sym,['u','s','t','a'][i],2,x-12,y-z-25);
   });
   return h+'<g class="tram"><rect x="-7" y="-5" width="14" height="10" rx="2" fill="#ffcd45" stroke="#0f172a" stroke-width="2"/><path d="M-5 -2h10" stroke="#334155" stroke-width="3"/></g></svg>'+points.map(([x,y],i)=>'<button data-ward="'+i+'" style="left:'+x/4.04+'%;top:'+(y-18)/2.5+'%" aria-label="'+esc(districts[i][0])+'" aria-pressed="'+(i===selected)+'"></button>').join('')+'</div>';
 }
 function initial(){
   const role=paths.findIndex(r=>r.id===read('career',''));
   return Math.max(0,districts.findIndex(d=>d[3].includes(role)));
 }
 function world(p){
   main.innerHTML='<div class="eyebrow">SKOLIX / 4.0</div><h1>Tudásváros</h1><div class="metropolis"><div id="map3"></div><div id="ward"></div></div><div class="sx"><a href="#/atlas">Kurzustérkép →</a><a href="#/forge">Építőműhely →</a><a href="#/medals">Jelvényeim →</a><a href="#/studio/plan">Mai terv →</a></div>';

   let zoom=false;
   function show(i,focus){
     const [title,,color,rs,lab,desc]=districts[i];
     $('#map3').innerHTML='<div class="viewport3">'+city(i)+'</div><button id="zoom3" aria-pressed="'+zoom+'">Nagyítás</button><div class="wardNav">'+districts.map(([name],j)=>'<button data-area="'+j+'" aria-pressed="'+(j===i)+'">'+esc(name)+'</button>').join('')+'</div>';
     $('#ward').innerHTML='<div class="eyebrow" style="color:'+color+'">0'+(i+1)+' / 04</div><h2>'+esc(title)+'</h2><p>'+esc(desc)+'</p>'+rs.map(j=>{
       const r=paths[j],g=lessons(r);
       return '<a class="route3" href="#/career/'+esc(r.id)+'">'+icon(districts[i][1],i)+'<span>'+esc(r.cim)+'<progress aria-label="Teljesítés" value="'+g.filter(complete).length+'" max="'+g.length+'"></progress></span><b>'+percent(g)+'%</b></a>';
     }).join('')+'<a class="jump" href="#/forge/'+esc(lab)+'">Gyakorlás a negyedben →</a>';
     main.querySelectorAll('[data-ward],[data-area]').forEach(b=>b.onclick=()=>show(Number(b.dataset.ward??b.dataset.area),b.hasAttribute('data-area')?'area':'ward'));
     function scale(){
       const view=$('.viewport3');
       view.classList.toggle('zoom',zoom);
       $('#zoom3').setAttribute('aria-pressed',String(zoom));
       const target=view.querySelector('[aria-pressed=true]');
       view.scrollLeft=target.offsetLeft-view.clientWidth/2;
     }
     $('#zoom3').onclick=()=>{zoom=!zoom;scale()};
     scale();
     if(focus)$('[data-'+focus+'="'+i+'"]').focus({preventScroll:true});
   }
   show(/^[0-3]$/.test(p[1])?Number(p[1]):initial());
 }
 function medals(){
   const groups=AK.kurzusok.map(k=>items.filter(x=>x.k===k));
   const unlocked=groups.filter(g=>g.every(complete)).length;
   const now=new Date(),date=new Date(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate()));
   const week=Math.floor((date.getTime()/86400000+3)/7);
   const role=paths[week%paths.length];
   const missions=lessons(role).filter((x,i)=>i%3===week%3).slice(0,3);
   const levels=[[0,'Felfedező','person'],[1,'Térképész','globe'],[5,'Alkotó','gear'],[15,'Feltaláló','robot'],[40,'Építész','building'],[100,'Városmester','chip']];
   const nextLevel=levels.find(([n])=>n>unlocked);
   const [,title,symbol]=levels.filter(([n])=>unlocked>=n).at(-1);
   main.innerHTML='<div class="eyebrow">SKOLIX / GYŰJTEMÉNY</div><h1>'+unlocked+' / 100 jelvény</h1>'+
    panel(title,'<div class="guide">'+PX.island(symbol,'t','target')+'<p>'+esc(nextLevel?nextLevel[0]+' kurzusnál új karaktert kapsz.':'Minden karaktert megszereztél.')+'</p></div>')+
    panel('A hét útvonala · '+role.cim,missions.map(x=>link(x,(complete(x)?'✓ ':'')+x.l.cim)).join('')+'<a class="jump" href="#/boss/'+esc(role.id)+'">Záróküldetés →</a>')+
    '<p>Egy kurzus minden leckéjét bejárva színes lesz a jelvényed.</p><div class="medals">'+groups.map((g,i)=>{
      const x=g.find(t=>!complete(t))||g[0];
      return '<a href="#/l/'+esc(x.id)+'" class="'+(g.every(complete)?'earned':'')+'">'+PX.island(PX.courseIcon(x.k),PX.kindOfCourse(x.k),'plain')+'<small>#'+(i+1)+' · '+g.filter(complete).length+'/'+g.length+'</small>'+esc(x.k.cim)+'</a>';
    }).join('')+'</div>';
 }
 const briefs=[
   ['agent','Forráshű ügyfélszolgálat','A tegnapi díj 1900 pont, a mai 2100. Tervezd meg, hogyan válaszolsz a tegnapra vonatkozó kérdésre.','Melyik dátum dönti el a használt árat?','Hogyan lehet visszakeresni a kiválasztott forrást?','Mi történik, ha nincs érvényes találat?'],
   ['sheet','Költséghíd','A tervezett 100 órát 8 pontra áraztad, a tényleges 110 órát 9 pontra. Mutasd be az eltérést.','Az alapérték 800, a tény 990?','Szétválik a 80 pontos volumen- és 110 pontos árhatás?','A két hatás összege egyezik az eltéréssel?'],
   ['sql','Területi jelentés','A forgalmi mintából készíts külön összesítést Pestre és Budára.','Van külön feltétel a két területre?','Egyezik a 200 és 220 pontos részösszeg?','A kontrollösszeg 420?'],
   ['sap','Eltérő szállítás','Ötven megrendelt és számlázott darabból 45 érkezett be. Egységár 8 pont. Írj egyeztetési tervet.','Azonos a mértékegység?','Szerepel a 40 pontnyi eltérés?','Kiderül, mit kell ellenőrizni a továbblépéshez?'],
   ['flow','Dupla feldolgozás','Hálózati hiba után ismét megérkezik az A12 tétel. Írj rövid helyreállítási tervet.','A tétel kulcsa alapján döntesz?','A kontrollösszeg 200?','Mi történik újabb újrapróbáláskor?'],
   ['python','Értékhatár','A mintában különítsd el a legalább 80 pontos tételeket. Add meg a kifejezést és az ellenőrző számítást.','A pontosan 80 pontos tétel is bekerül?','A felhasznált három érték összege 340?','Hogyan kezeled az üres bemenetet?'],
   ['dashboard','Havi vezetői nézet','Azonosítsd a mintában a negatív terveltérést, majd mutasd be a negyedév egészét.','A februári eltérés −30?','A három hónap összege +10?','A tény és a feltételezett ok külön szerepel?'],
   ['flow','Megszakítható betöltés','Öt rekordból kettőt már mentettél. Tervezd meg az újraindítást.','A mérföldkő csak sikeres mentés után lép?','Három rekord vár feldolgozásra?','Egy ismételt tétel sem növeli az összeget?'],
   ['sql','Hívásrekordok','Két azonos hosszúságú hívás közül az egyik újra megérkezik. Adj szabályt a havi kivonat ellenőrzésére.','Azonosító alapján szűrsz?','Mindkét eredeti hívás megmarad?','Megkülönbözteted a másodpercet és a percet?'],
   ['flow','Offline tanulás','Írj teszttervet arra, hogy egy tanuló megszakadó kapcsolattal folytatja a leckét.','Kipróbálod az offline újratöltést?','Ellenőrzöd a mentett haladást?','Kitérsz a kapcsolat visszatérésére?'],
   ['dashboard','Termékkísérlet','Az A csoportban 50-ből 10, a B csoportban 80-ból 20 befejezés volt. Fogalmazz döntési javaslatot.','A két arány 20% és 25%?','Öt százalékpont a különbség?','Jelzed az eredmény bizonytalanságát?'],
   ['neuron','Modellvizsgálat','Tanítsd be az ÉS, majd a VAGY kapcsolatot. Rögzítsd, hány tanítási kör után sikerült mind a négy minta.','Mindkét feladatot újrakezdted?','Rögzítetted a súlyokat és az eltolást?','Megkülönbözteted a tanítási mintát a független teszttől?']
 ];
 function project(p){
   const r=paths.find(t=>t.id===p[1])||paths[0],idx=paths.indexOf(r);
   const [tool,title,brief,...checks]=briefs[idx];
   const state=read('capstone',{}),old=state[r.id]||{};
   main.innerHTML='<div class="eyebrow">'+esc(r.cim)+' / ZÁRÓPROJEKT</div><h1>'+esc(title)+'</h1>'+
    panel('Feladat','<p>'+esc(brief)+'</p><a class="jump" href="#/forge/'+esc(tool)+'">Kapcsolódó műhely →</a>')+
    '<section class="pane forge"><label>Saját megoldás<textarea rows="7" id="solution" maxlength="4000" placeholder="Mutasd be a döntésedet, a számítást és az ellenőrzést."></textarea></label><p>Csak fiktív adatot írj be. A szöveget ezen az eszközön mentjük.</p><details><summary>Önértékelés</summary>'+checks.map((q,i)=>'<label class="judge"><input type="checkbox" '+(old.mark?.[i]?'checked':'')+'>'+esc(q)+'</label>').join('')+'</details><output id="saved3"></output><button id="export3">Projekt letöltése</button></section><a class="jump" href="#/studio/shelf">Portfólió →</a>';
   const field=$('#solution'),boxes=[...main.querySelectorAll('.judge input')];
   field.value=old.text||'';
   function save(){
     const mark=boxes.map(b=>b.checked);
     const draft={text:field.value,mark};
     try{
       const all=read('capstone',{});
       all[r.id]=draft;
       localStorage.setItem('skolix-capstone',JSON.stringify(all));
       $('#saved3').textContent='Mentve · '+mark.filter(Boolean).length+' / 3 saját ellenőrzés';
     }catch{$('#saved3').textContent='A helyi mentés sikertelen. Töltsd le a megoldást.'}
   }
   field.oninput=save;boxes.forEach(b=>b.onchange=save);
   $('#export3').onclick=()=>{
     if(!field.value.trim()){$('#saved3').textContent='Először írd le a megoldást.';return}
     const body=[title,brief,field.value,'Önértékelés',...checks.map((q,i)=>(boxes[i].checked?'[x] ':'[ ] ')+q)].join('\n\n');
     const a=document.createElement('a');a.download='skolix-'+r.id+'.txt';
     a.href=URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
   };
 }
 const pages={project,world,medals,forge:p=>window.Forge({main,esc,panel,tab:p[1]})};
 return {door,preview:()=>city(initial()),has:k=>Object.hasOwn(pages,k),open:p=>{pages[p[0]](p);document.title=$('h1').textContent+' — SKOLIX'}};
};
