'use strict';
window.Mastery=(()=>{
 const unique=values=>Array.from(new Set(values));
 function choice(k,answer,others,m){
   const v=unique([answer,...others]).slice(0,4);
   return {k,v,h:0,m};
 }
 function questions(k,l){
   const i=k.leckek.indexOf(l);
   const practice=AK.practice.get(k.id);
   if(practice)return [l.q,practice(i,0),practice(i,1)];
   const title=l.cim+' · ';
   const others=k.leckek.slice(i+1).concat(k.leckek.slice(0,i));
   if(k.id.startsWith('dontes-')){
     const reason=choice(title+'Melyik indok támasztja alá a döntést? '+l.o,l.q.m,others.map(x=>x.q.m),l.q.m);
     const example=others[0];
     const apply=choice(title+'Melyik helyzetben alkalmazható az alábbi magyarázat? '+example.q.m,example.o,others.slice(1).map(x=>x.o),example.q.v[example.q.h]+' · '+example.q.m);
     return [l.q,reason,apply];
   }
   const order=l.s.map(s=>s.c);
   const pos=1+i%(order.length-1);
   const sequence=choice(title+'Mi a(z) '+pos+'. jelenetet („'+order[pos-1]+'”) közvetlenül követő lépés címe?',order[pos],order.slice(pos+1).concat(order.slice(0,pos)),l.s[pos].t);
   const labels=new Map(l.n.map(n=>[n[0],n[1]]));
   const scenes=l.s.flatMap((s,j)=>(s.go||[]).filter(([a,b,label])=>
     s.go.filter(g=>g[0]===a&&g[2]===label).length===1).map(([a,b,label])=>({a,b,label,j})));
   let structure;
   if(scenes.length){
     const {a,b,label,j}=scenes[i%scenes.length];
     structure=choice(title+'A(z) '+(j+1)+'. jelenetben a „'+labels.get(a)+'” állomás elküldi a „'+label+'” csomagot. Ki kapja?',labels.get(b),[...labels.values()],l.s[j].t);
   }else{
     const s=l.s.find(s=>s.on?.length===1);
     if(s)structure=choice(title+'Melyik az egyetlen kiemelt elem a „'+s.c+'” jelenetben?',labels.get(s.on[0]),[...labels.values()],s.t);
     else structure=choice(title+'Melyik címhez tartozik a következő magyarázat? '+l.s[0].t,order[0],order,l.s[0].t);
   }
   return [l.q,structure,sequence];
 }
 function shuffled(q){
   const order=q.v.map((_,j)=>j);
   for(let j=order.length-1;j>0;j--){
     const t=Math.floor(Math.random()*(j+1));
     [order[j],order[t]]=[order[t],order[j]];
   }
   return order;
 }
 const store='skolix-javitas-v1';
 const valid=v=>v&&typeof v==='object'&&!Array.isArray(v)&&Object.entries(v).every(([id,n])=>/^[a-z0-9-]+\/[a-z0-9-]+$/.test(id)&&Number.isSafeInteger(n)&&n>=1&&n<=7);
 function pending(){
   try{const data=JSON.parse(localStorage.getItem(store));if(valid(data))return data}catch{}
   return {};
 }
 function record(id,j,correct){
   const data=pending(),mask=data[id]||0;
   const next=correct?mask&~(1<<j):mask|(1<<j);
   if(mask===next)return true;
   if(next)data[id]=next;else delete data[id];
   try{localStorage.setItem(store,JSON.stringify(data));return true}catch{return false}
 }
 function mount({host,k,l,esc,recQuiz,complete,toast}){
   const id=k.id+'/'+l.id;
   const bank=questions(k,l);
   let pos=0,passed=0;
   function paint(focus){
     const q=bank[pos];
     host.innerHTML='<div class="eyebrow">TUDÁSPRÓBA · '+(pos+1)+' / 3</div><div class="q" tabindex="-1">'+esc(q.k)+'</div>'+
       shuffled(q).map(j=>'<button type="button" class="opt" data-j="'+j+'">'+esc(q.v[j])+'</button>').join('')+
       '<div class="why" tabindex="-1" hidden></div><button class="next45" hidden></button>';
     const why=host.querySelector('.why'),next=host.querySelector('.next45');
     host.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{
       const ok=Number(b.dataset.j)===q.h;
       host.querySelectorAll('.opt').forEach(el=>{
         el.disabled=true;
         if(+el.dataset.j===q.h)el.classList.add('ok');else if(el===b)el.classList.add('bad');
       });
       if(!record(id,pos,ok))toast('A javítási lista nem menthető.');
       if(pos===0)recQuiz(k,l,ok);
       if(ok)passed++;
       why.hidden=false;
       why.textContent=(ok?'Helyes. ':'Helyes válasz: '+q.v[q.h]+'. ')+q.m;
       if(pos===2){
         why.textContent+=' Eredmény: '+passed+' / 3. '+(passed===3?'Sikeres tudáspróba.':'Nézd át az indoklást, majd próbáld újra.');
         if(passed===3)complete();
       }
       next.hidden=false;
       next.textContent=pos===2?'Új próba':'Következő kérdés →';
       next.onclick=()=>{pos=(pos+1)%3;if(!pos)passed=0;paint(true)};
       why.focus();
     });
     if(focus)host.querySelector('.q').focus();
   }
   paint(false);
 }
 return {questions,shuffled,valid,pending,record,mount};
})();
