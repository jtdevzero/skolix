'use strict';
window.Project5=(main,esc)=>{
 const day=new Date();
 const week=Math.floor((Date.UTC(day.getFullYear(),day.getMonth(),day.getDate())-Date.UTC(2026,0,5))/604800000);
 const units=100+10*((week%8+8)%8),price=25,actual=units+12;
 const rows=[['DT-71',units,price],['DT-72',12,price],['DT-72',12,price]];
 const plan=units*price,amount=actual*price;
 const jobs=[
   ['Beszerzés','Az azonos bizonylatszámú sorok ugyanarra a szállításra vonatkoznak. Melyik bizonylatot kell egyeztetni?', 'Bizonylatszám','DT-72','A DT-72 kétszer szerepel. A két egyforma sorból egyet számolunk el.','dontes-szamla'],
   ['Pénzügy','Az egyeztetés megerősítette a duplikációt. Mennyi a tényleges költség a javítás után?', 'Ezer forint',amount,actual+' egység × 25 ezer Ft = '+amount+' ezer Ft.','riport-adat'],
   ['Kontrolling','A terv '+units+' egység volt, változatlan egységárral. Mennyi a túllépés a terv százalékában? Kerekíts egy tizedesre.', 'Eltérés (%)',Math.round((amount-plan)/plan*1000)/10,'A többletet a tervvel oszd el. A 300 ezer Ft többletet a 12 extra egység okozza.','riport-terv'],
   ['Vezetői döntés','Jelöld meg mindkét állítást, amelyet az adatok alátámasztanak.', ['Nőtt az egységár.','Több eszközt vettünk a tervezettnél.','A többlet a duplikáció kiszűrése után is megmarad.','A beszállító hibáját bizonyítottuk.'],'12','A mennyiség változott. A duplikáció okáról a számok önmagukban nem mondanak semmit.','dontes-terv']
 ];
 let i=0,errors=0;
 main.innerHTML='<h1>DunaTel · Heti projekt</h1><p>A hálózatbővítés számlái megérkeztek. Készíts ellenőrzött döntési javaslatot! A feladat adatai hétfőnként változnak.</p><section class="panel5"><h2>Eszközbeszerzés</h2><table><thead><tr><th>Bizonylat</th><th>Darab</th><th>Ár/db<br>ezer Ft</th></tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table><p>Terv · '+esc(units)+' db · '+esc(plan)+' ezer Ft</p></section><form class="panel5" id="job5"></form>';
 document.title='DunaTel · Heti projekt — SKOLIX';
 const form=main.querySelector('#job5');
 function draw(){
   if(i===jobs.length){
     form.innerHTML='<h2 tabindex="-1">Vezetői összefoglaló</h2><p>A korrigált költség '+esc(amount)+' ezer Ft. A 12 további eszköz '+esc(jobs[2][3])+'% túllépést jelent. A többlet rendelési engedélyét még ellenőrizni kell.</p><p>4 lezárt feladat · '+esc(errors)+' javítás</p><button type="button">Riport nyomtatása</button><a href="#/company">Tovább a negyedéves záráshoz →</a>';
     form.querySelector('button').onclick=()=>window.print();
   }else{
     const [title,q,label,answer,why,kid]=jobs[i],multi=Array.isArray(label);
     const course=AK.kurzusok.find(k=>k.id===kid);
     form.innerHTML='<h2 tabindex="-1">'+esc(i+1)+' / 4 · '+esc(title)+'</h2><p>'+esc(q)+'</p>'+(multi?label.map((s,j)=>'<label><input type="checkbox" value="'+j+'"> '+esc(s)+'</label>').join(''):'<label>'+esc(label)+'<input required autocomplete="off" inputmode="'+(i?'decimal':'text')+'"></label>')+'<button>Ellenőrzés</button><output aria-live="polite"></output><a href="#/l/'+esc(kid)+'/'+esc(course.leckek[0].id)+'">Kapcsolódó lecke →</a>';
     form.onsubmit=e=>{
       e.preventDefault();
       const raw=form.querySelector('input').value.trim().toUpperCase();
       const value=multi?[...form.querySelectorAll(':checked')].map(b=>b.value).join(''):i?Number(raw.replace(',','.')):raw;
       const ok=value===answer;
       form.querySelector('output').textContent=ok?'Helyes. '+why:'Próbáld újra. '+['Melyik azonosító szerepel kétszer?','Csak két különböző tételt számolj.','A többletet a tervhez viszonyítsd.','Válaszd külön a tényt és a feltételezést.'][i];
       if(!ok){errors++;return}
       for(const el of form.querySelectorAll('input'))el.disabled=true;
       const next=form.querySelector('button');
       next.textContent=i===3?'Riport megtekintése':'Következő részleg →';
       form.onsubmit=event=>{event.preventDefault();i++;draw()};
       next.focus();
     };
   }
   if(i)form.querySelector('h2').focus();
 }
 draw();
};
