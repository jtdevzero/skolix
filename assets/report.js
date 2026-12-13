'use strict';
window.SkolixReport=function(main,esc){
 const data=[
  ['Március',500,[[101,240],[102,120],[102,120],[103,180]],'A kampány hozta a terv feletti bevételt.'],
  ['Április',600,[[201,300],[202,160],[203,110],[201,300]],'A kiesést a versenytárs új ajánlata okozta.'],
  ['Május',400,[[301,140],[301,140],[302,100],[303,160]],'Minden régió pontosan teljesítette a tervet.']
 ];
 const key='skolix-report-v1';
 const empty=()=>({month:0,rounds:data.map(()=>({step:0,row:-1}))});
 function load(){
   try{
     const s=JSON.parse(localStorage.getItem(key));
     if(Number.isInteger(s.month)&&data[s.month]&&s.rounds.length===data.length&&
        data.every(([,plan,rows],i)=>{
          const {step,row}=s.rounds[i];
          return [0,1,2,3].includes(step)&&Number.isInteger(row)&&(step===0?row===-1:rows.some(([id],j)=>j!==row&&id===rows[row]?.[0]));
        }))return s;
   }catch{}
   return empty();
 }
 const state=load(),host=document.createElement('section');
 host.className='report';
 main.append(host);
 const money=n=>n.toLocaleString('hu-HU')+' eFt';
 const signed=n=>(n>0?'+':'')+String(n).replace('.',',');
 const answer=(i,t)=>'<button class="answer" data-choice="'+i+'">'+esc(t)+'</button>';
 function render(move=false){
   const {month,rounds}=state,r=rounds[month];
   const [label,plan,rows,claim]=data[month];
   const total=rows.reduce((s,[id,value],i)=>s+(i===r.row?0:value),0);
   const delta=total-plan,pct=100*delta/plan;
   const facts=label+' · '+money(total)+' a '+money(plan)+' tervhez képest. Eltérés '+signed(delta)+' eFt ('+signed(pct)+'%).';
   const titles=['Szűrd ki a másodpéldányt','Mekkora az eltérés?','Ellenőrizd az AI szövegét','Jóváhagyott jelentés'];
   const lessons=['riport-adat/dupla','riport-terv/bazis','riport-ai/ok','riport-ai/kiadas'];
   const chart=(name,n)=>'<div class="measure"><span>'+esc(name)+'</span><span class="meter"><i style="width:'+Math.round(n/Math.max(total,plan)*100)+'%"></i></span><b>'+esc(money(n))+'</b></div>';
   let body='';
   if(r.step===0){
     body='<p>A fiktív DunaTel-kivonatban minden tételazonosító egyszer szerepelhet. Az összegek ezer forintban értendők. Válaszd ki az ismétlődő sor egyik példányát.</p><div class="records">'+rows.map(([id,n],i)=>'<button data-row="'+i+'"><span>'+esc(i+1)+'.</span><b>DT-'+esc(id)+'</b><strong>'+esc(money(n))+'</strong></button>').join('')+'</div>';
   }else if(r.step===1){
     body='<p>A DT-'+esc(rows[r.row][0])+' egyik példányát kivetted. Hány százalékkal tér el a tisztított tény a tervtől?</p><form><label for="percent">Eltérés százalékban</label><div class="entry"><input id="percent" type="text" inputmode="text" maxlength="10" placeholder="pl. −3,5" required><button>Ellenőrzés</button></div></form><details><summary>Kérek segítséget</summary><p>(Tény − terv) ÷ terv × 100. Elmaradáskor írj mínuszjelet.</p></details>';
   }else if(r.step===2){
     const choices=['Megtartom a teljes szöveget','Csak az igazolt adatokat közlöm','A számokat törlöm, a következtetést megtartom'];
     body='<blockquote>'+esc(facts)+' <strong>'+esc(claim)+'</strong></blockquote><p>A kivonat kizárólag havi összegeket tartalmaz. Milyen szöveget engedsz tovább?</p>'+[0,1,2].map(j=>(j+month)%3).map(i=>answer(i,choices[i])).join('');
   }else{
     body='<p>'+esc(facts)+'</p><p>Az eltérés okáról és a régiók teljesítményéről nincs elegendő adat.</p><button id="downloadReport">Jelentés mentése (.txt)</button><button id="again">Újrakezdem ezt a hónapot</button>';
   }
   host.innerHTML='<div class="districts">'+data.map(([name],i)=>'<button data-month="'+i+'" aria-pressed="'+(month===i)+'">'+esc(name)+(rounds[i].step===3?' ✓':'')+'</button>').join('')+'</div>'+
    '<section class="pane sheet"><div class="eyebrow">DUNATEL / '+esc(label.toUpperCase())+' · '+(r.step?'TISZTÍTOTT':'NYERS')+'</div>'+chart('Terv',plan)+chart('Tény',total)+
    '<div class="track" aria-hidden="true">'+['Excel','Kontroll','AI'].map((t,j)=>'<span class="'+(j<r.step?'passed':j===r.step?'current':'')+'">'+(j<r.step?'✓ ':'')+esc(t)+'</span>').join('')+'</div>'+
    '<h2 tabindex="-1">'+esc(titles[r.step])+'</h2>'+body+'<p role="status"></p><a class="jump" href="#/l/'+esc(lessons[r.step])+'">Kapcsolódó lecke →</a></section><p>A műhely állása ezen a böngészőn marad, a leckék haladásától külön.</p>';
   const hint=msg=>host.querySelector('[role=status]').textContent=msg;
   if(move){
     const heading=host.querySelector('h2');
     heading.focus({preventScroll:true});
     if(heading.getBoundingClientRect().top<80||heading.getBoundingClientRect().top>innerHeight-160)host.scrollIntoView({block:'start'});
   }
   const update=()=>{
     render(true);
     try{localStorage.setItem(key,JSON.stringify(state))}catch{hint('Az állás csak a lap bezárásáig marad meg.')}
   };
   host.querySelectorAll('[data-month]').forEach(b=>b.onclick=()=>{state.month=Number(b.dataset.month);update()});
   host.querySelectorAll('[data-row]').forEach((b,i)=>b.onclick=()=>{
     if(!rows.some(([id],j)=>j!==i&&id===rows[i][0]))return hint('Ez az azonosító csak egyszer látható. Keress egyező DT-számot és összeget.');
     r.row=i;r.step=1;update();
   });
   if(r.step===1)host.querySelector('form').onsubmit=e=>{
     e.preventDefault();
     const val=host.querySelector('input').value.trim().replace(',','.').replace('−','-').replace(/\s*%$/,'');
     if(!/^[+-]?\d+(\.\d+)?$/.test(val))return hint('Írj be egy számot, például −3,5.');
     if(Number(val)!==pct)return hint(Number(val)===delta?'Ez az összeg ezer forintban. Oszd el a tervvel, majd szorozd százzal.':'A tervhez viszonyíts. Ha a tény kisebb, az eltérés negatív.');
     r.step=2;update();
   };
   host.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{
     if(b.dataset.choice!=='1')return hint('A kiemelt állítást a havi összegek nem igazolják. Tartsd meg az ellenőrizhető számokat.');
     r.step=3;update();
   });
   if(r.step===3){
     const next=rounds.findIndex(item=>item.step!==3);
     const again=host.querySelector('#again');
     if(next>=0){
       const button=document.createElement('button');
       button.className='answer';button.id='nextMonth';button.textContent='Következő feladat · '+data[next][0]+' →';
       button.onclick=()=>{state.month=next;update()};again.before(button);
     }else{
       again.insertAdjacentHTML('beforebegin','<p><b>Mindhárom jelentést ellenőrizted.</b></p><a class="jump" href="#/exams/riport-ai">AI-kurzusvizsga →</a>');
     }
     host.querySelector('#again').onclick=()=>{rounds[month]={step:0,row:-1};update()};
     host.querySelector('#downloadReport').onclick=()=>{
       const a=document.createElement('a');
       a.href=URL.createObjectURL(new Blob(['SKOLIX · DunaTel · oktatási minta\n'+facts+'\nAz eltérés okáról és a régiók teljesítményéről nincs elegendő adat.'],{type:'text/plain;charset=utf-8'}));
       a.download='DunaTel-0'+(month+3)+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
     };
   }
 }
 render();
};
