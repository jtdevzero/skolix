'use strict';
// A jelenetekben ténylegesen átadott csomagokat külön kezeljük a statikus élektől.
window.Lens=function(k,l,esc,host){
 const names=new Map(l.n.map(n=>[n[0],n[1]]));
 const events=l.s.flatMap((s,i)=>(s.go||[]).map(([a,b,label])=>({a,b,label,i})));
 const byScene=l.s.map(s=>new Set([...(s.on||[]),...(s.go||[]).flatMap(([a,b])=>[a,b])]));
 const nodes=[...names.keys()];
 const button=(i,t)=>'<button data-jump="'+i+'">'+esc(t)+'</button>';
 const charts=['Idővonal','Kapcsolati mátrix','Aktivitástérkép','Csomagszám','Sugárdiagram','Útvonalfa','Szekvencia','Kördiagram','Kapcsolati háló','Sávdiagram'];
 const text=id=>names.get(id)||'';
 const pair=e=>text(e.a)+' → '+text(e.b);
 const first=id=>byScene.findIndex(g=>g.has(id));
 const freq=nodes.map(id=>byScene.filter(g=>g.has(id)).length);
 const palette=['#0647b5','#007553','#97143e','#946000','#6638a3','#00708a'];
 const color=i=>palette[i%palette.length];
 const questions=[
 ['Mi a lecke kiinduló problémája?',l.o],
 ['Melyik lépés következik a „'+l.s[0].c+'” jelenet után?',l.s[1]?.t||l.r[0]],
 events.length?['Honnan hová kerül az első „'+events[0].label+'” csomag?',pair(events[0])+' · '+l.s[events[0].i].t]:['Milyen szerepet kap a „'+text(nodes[0])+'” elem?',l.s[first(nodes[0])].t],
 ['Mit érdemes megjegyezni a lezárásból?',l.r.at(-1)],
 [l.q.k,l.q.v[l.q.h]+' · '+l.q.m]
 ];
 host.insertAdjacentHTML('afterend','<details class="pane lens"><summary>Ábranézetek · 10</summary><label>Ábratípus<select id="lensType">'+charts.map(t=>'<option>'+esc(t)+'</option>').join('')+'</select></label><div id="lensBody"></div></details><details class="pane recall"><summary>Önellenőrzés · 5 kérdés</summary><p>Először válaszolj saját szavaiddal, utána nyisd le a magyarázatot.</p>'+questions.map(([q,a],i)=>'<details><summary>'+(i+1)+'. '+esc(q)+'</summary><p>'+esc(a)+'</p></details>').join('')+'</details>');
 const box=document.querySelector('#lensBody'),select=document.querySelector('#lensType');
 const none='<p>Ebben a leckében nincs animált adatátadás. A jelenetek tartalmát az aktivitástérképen láthatod.</p>';
 function legend(){return '<div class="legend3">'+nodes.map((id,i)=>button(first(id),(i+1)+' · '+text(id))).join('')+'</div>'}
 function graph(mode){
   const count=nodes.length;
   const point=(i,r=92)=>[132+r*Math.sin(2*Math.PI*i/count),132-r*Math.cos(2*Math.PI*i/count)];
   const line=(p,q,c,w=2)=>'<line x1="'+p[0]+'" y1="'+p[1]+'" x2="'+q[0]+'" y2="'+q[1]+'" stroke="'+c+'" stroke-width="'+w+'"/>';
   let s='<svg viewBox="0 0 264 264" aria-hidden="true">';
   if(mode===4){
     for(const r of [23,46,69,92])s+='<circle cx="132" cy="132" r="'+r+'" fill="none" stroke="#94a3b8"/>';
     nodes.forEach((id,i)=>{s+=line([132,132],point(i),'#94a3b8',1)+line([132,132],point(i,92*freq[i]/l.s.length),color(i),7)});
   }else if(mode===7){
     let start=0;
     const total=freq.reduce((a,b)=>a+b,0);
     freq.forEach((v,i)=>{
       const pct=100*v/total;
       s+='<circle cx="132" cy="132" r="77" fill="none" stroke="'+color(i)+'" stroke-width="32" pathLength="100" stroke-dasharray="'+pct+' '+(100-pct)+'" stroke-dashoffset="'+(-start)+'" transform="rotate(-90 132 132)"/>';
       start+=pct;
     });
     s+='<text x="132" y="139" text-anchor="middle" font-size="24">'+total+'</text>';
   }else{
     for(const e of events){
       const a=point(nodes.indexOf(e.a)),b=point(nodes.indexOf(e.b));
       s+=line(a,b,'#0647b5',3);
     }
   }
   if(mode!==7)nodes.forEach((id,i)=>{
     const [x,y]=point(i,mode===4?113:92);
     s+='<circle cx="'+x+'" cy="'+y+'" r="14" fill="#f8fafc" stroke="'+color(i)+'" stroke-width="3"/><text text-anchor="middle" x="'+x+'" y="'+(y+5)+'" font-size="14">'+(i+1)+'</text>';
   });
   return s+'</svg>'+nodes.map((id,i)=>'<div class="key3" style="border-color:'+color(i)+'">'+button(first(id),(i+1)+' · '+text(id)+' · '+freq[i]+' jelenet')+'</div>').join('');
 }
 function draw(){
   const mode=select.selectedIndex;
   let h='';
   if(mode===0)h='<ol class="timeline3">'+l.s.map((s,i)=>'<li>'+button(i,(i+1)+' · '+s.c)+'<p>'+esc([...byScene[i]].map(text).join(' · '))+'</p></li>').join('')+'</ol>';
   if(mode===1||mode===2){
     const rows=mode===1?nodes:byScene;
     h='<p>'+(mode===1?'Sor = feladó, oszlop = címzett. A szám az átadások darabszáma.':'Sor = jelenet, oszlop = elem. A pont aktív elemet jelöl.')+'</p><div class="matrix3" tabindex="0"><table><thead><tr><th>↓ →</th>'+nodes.map((_,i)=>'<th>'+(i+1)+'</th>').join('')+'</tr></thead><tbody>'+rows.map((r,j)=>'<tr><th>'+(j+1)+'</th>'+nodes.map(id=>{
       const v=mode===1?events.filter(e=>e.a===r&&e.b===id).length:Number(r.has(id));
       return '<td class="'+(v?'hot':'')+'">'+(v?mode===1?v:'●':'–')+'</td>';
     }).join('')+'</tr>').join('')+'</tbody></table></div>'+legend();
   }
   if(mode===3)h='<p>Átadott csomagok jelenetenként</p><div class="hist3">'+l.s.map((s,i)=>{
     const n=s.go?.length||0;
     return '<button data-jump="'+i+'" aria-label="'+esc(s.c+' · '+n+' csomag')+'">'+n+'<i style="height:'+n*18+'px"></i>'+(i+1)+'.</button>';
   }).join('')+'</div>';
   if([4,7,8].includes(mode))h='<p>'+({4:'A sugár hossza mutatja, a jelenetek mekkora részében aktív az elem.',7:'Az összes aktív szereplés megoszlása az elemek között.',8:'A vonal közvetlen csomagváltást jelöl. Az irányokat a mátrix mutatja.'})[mode]+'</p>'+graph(mode);
   if(mode===5)h=events.length?nodes.map(id=>{
     const list=events.filter(e=>e.a===id);if(!list.length)return '';
     return '<div class="branch3"><b>'+esc(text(id))+'</b>'+list.map(e=>button(e.i,'↳ '+text(e.b)+' · '+e.label)).join('')+'</div>';
   }).join(''):none;
   if(mode===6)h=events.length?events.map(e=>'<div class="sequence3">'+button(e.i,(e.i+1)+'. '+pair(e))+'<span>'+esc(e.label)+'</span></div>').join(''):none;
   if(mode===9)h=nodes.map((id,i)=>button(first(id),text(id)+' · '+freq[i]+' / '+l.s.length)+'<progress aria-label="'+esc(text(id))+'" value="'+freq[i]+'" max="'+l.s.length+'"></progress>').join('');
   box.innerHTML=h;
 }
 select.onchange=draw;
 box.parentElement.ontoggle=()=>{if(!box.firstChild)draw()};
 box.onclick=e=>{
   const b=e.target.closest('[data-jump]');if(!b)return;
   const step=host.querySelectorAll('.steps button')[+b.dataset.jump];
   step.click();step.focus({preventScroll:true});host.scrollIntoView({block:'center'});
 };
};
