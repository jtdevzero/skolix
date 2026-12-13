(function(){
'use strict';
var KS=window.AK.kurzusok;
var SKEY='ai-kurzus-v1';
var $=function(s){return document.querySelector(s)};
var main=$('#main'),side=$('#side');

/* ---------- segédek ---------- */
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function norm(v){if(!v||typeof v!=='object'||!v.done||typeof v.done!=='object')v={done:{}};
  v.quiz=(v.quiz&&typeof v.quiz==='object')?v.quiz:{};v.bm=(v.bm&&typeof v.bm==='object')?v.bm:{};
  v.days=Array.isArray(v.days)?v.days.filter(function(d){return typeof d==='string'&&!isNaN(Date.parse(d))&&new Date(d).toISOString().slice(0,10)===d&&/^\d{4}-\d{2}-\d{2}$/.test(d)}).slice(-400):[];
  v.last=(typeof v.last==='string'&&/^[a-z0-9-]+\/[a-z0-9-]+$/.test(v.last))?v.last:'';return v}
function load(){try{return norm(JSON.parse(localStorage.getItem(SKEY)))}catch(e){return norm(null)}}
function save(p){try{localStorage.setItem(SKEY,JSON.stringify(p));return true}catch(e){toast('A böngésző nem tudott menteni. Mentsd fájlba a haladást.');return false}}
var prog=load();
function toast(t){var el=$('#toast');el.textContent=t;el.classList.add('on');clearTimeout(toast._t);toast._t=setTimeout(function(){el.classList.remove('on')},2200)}
function key(k,l){return k.id+'/'+l.id}
var BOX=[0,1,3,7,21]; /* ismétlési időközök napokban (Leitner-dobozok) */
function ymd(d){var m=d.getMonth()+1,x=d.getDate();return d.getFullYear()+'-'+(m<10?'0':'')+m+'-'+(x<10?'0':'')+x}
function addDay(){var t=ymd(new Date());if(prog.days.indexOf(t)<0){prog.days.push(t);prog.days=prog.days.slice(-400)}}
function streak(){var set={};prog.days.forEach(function(d){set[d]=1});var d=new Date(),n=0;if(!set[ymd(d)])d.setDate(d.getDate()-1);
  while(set[ymd(d)]){n++;d.setDate(d.getDate()-1)}return n}
function recQuiz(k,l,ok){var q=prog.quiz[key(k,l)]||{b:0,d:0,n:0,ok:0};q.n=(q.n||0)+1;if(ok){q.ok=(q.ok||0)+1;q.b=Math.min(4,(q.b||0)+1)}else q.b=0;
  q.d=Date.now()+BOX[q.b]*86400000;prog.quiz[key(k,l)]=q;addDay();save(prog);updProg()}
function dueList(){var now=Date.now(),out=[];KS.forEach(function(k){k.leckek.forEach(function(l){var q=prog.quiz[key(k,l)];if(q&&l.q&&q.d<=now)out.push({k:k,l:l,d:q.d})})});
  out.sort(function(a,b){return a.d-b.d});return out}
function total(){var n=0;KS.forEach(function(k){n+=k.leckek.length});return n}
function doneCount(){var n=0;KS.forEach(function(k){k.leckek.forEach(function(l){if(prog.done[key(k,l)])n++})});return n}
function updProg(){var t=total(),d=doneCount();$('#prog-bar').style.width=(t?d/t*100:0)+'%';$('#prog-txt').textContent=d+' / '+t+' lecke';
  var c=$('#streak'),sn=streak(),du=dueList().length;if(c){var tx=[];if(sn)tx.push(sn+' napos sorozat');if(du)tx.push(du+' ismétlés');c.hidden=!tx.length;c.textContent=tx.join(' · ')}}

/* ---------- elrendezés ---------- */
function edgesOf(l){
  if(l.e)return l.e;
  var n=l.n,ids=n.map(function(x){return x[0]}),e=[],mode=l.mod||'flow';
  if(mode==='hub'){for(var i=1;i<ids.length;i++)e.push([ids[0],ids[i]])}
  else if(mode==='split'){for(var i=1;i<ids.length-1;i++){e.push([ids[0],ids[i]]);e.push([ids[i],ids[ids.length-1]])}}
  else{for(var i=0;i<ids.length-1;i++)e.push([ids[i],ids[i+1]]);if(mode==='cycle')e.push([ids[ids.length-1],ids[0]])}
  return e}
function arrowMk(id,col){var h='<marker id="'+id+'" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto"><g fill="'+col+'" shape-rendering="crispEdges">',w=[2,4,6,8,8,6,4,2];
  for(var i=0;i<8;i++)h+='<rect x="0" y="'+i+'" width="'+w[i]+'" height="1"/>';return h+'</g></marker>'}
var motion=matchMedia('(prefers-reduced-motion: reduce)'),reduce=motion.matches||document.documentElement.classList.contains("still5");
motion.addEventListener('change',function(e){
  reduce=e.matches||document.documentElement.classList.contains("still5");
  if(P)P.paint();

});

// Két oszlop, a folyamat kígyózik, a ciklus a bal ágon indul lefelé.
function slot(mode,i,n){
  if(Object.hasOwn(AK.dontesModok,mode))return AK.dontesModok[mode][1][i].slice();
  var half=Math.ceil(n/2);
  if(mode==='layers')return [i+1,0];
  if(mode==='cycle')return i<half?[i+1,1]:[n-i,2];
  if(mode==='hub'){
    var mid=Math.ceil((n-1)/4)+1;
    if(!i)return [mid,0];
    var row=Math.ceil(i/2);
    return [row>=mid?row+1:row,i===n-1&&i%2?0:2-i%2];
  }
  if(mode==='split'){
    if(!i)return [1,0];
    if(i===n-1)return [Math.ceil((n-2)/2)+2,0];
    return [1+Math.ceil(i/2),i===n-2&&i%2?0:2-i%2];
  }
  return [1+Math.floor(i/2),[1,2,2,1][i%4]];
}

function drawScene(board,k,l,st){
  var sc=l.s[st.i],go=sc.go||[],seen=new Set(),hot=new Set(sc.on||[]);
  var nodes=new Map(l.n.map(n=>[n[0],n])),links=new Map(),orig=new Set(),dest=new Set();
  var full=st.all||st.i===l.s.length-1;
  function link(g,active){
    if(nodes.has(g[0])&&nodes.has(g[1]))links.set(g[0]+'>'+g[1],{g,active});
  }
  if(full)edgesOf(l).forEach(g=>link(g,false));
  l.s.slice(0,st.i+1).forEach(function(s){
    (s.on||[]).forEach(id=>seen.add(id));
    (s.go||[]).forEach(g=>{seen.add(g[0]);seen.add(g[1]);link(g,false)});
  });
  go.forEach(g=>{orig.add(g[0]);dest.add(g[1]);link(g,true)});
  var title=id=>nodes.get(id)?.[1]||id;
  var icon=g=>PX.pktIcon(g[2],k.id);
  var info=board.parentElement.nextElementSibling;
  info.hidden=!go.length;
  info.innerHTML=go.map(g=>'<div>'+PX.svg(icon(g),'u',2)+'<span><strong>'+esc(g[2]||'Adatcsomag')+'</strong> · '+esc(title(g[0]))+' → '+esc(title(g[1]))+'</span></div>').join('');
  var slots=l.n.map((n,i)=>slot(l.mod,i,l.n.length));
  var rows=slots.map(pos=>pos[0]).filter((r,i)=>full||!seen.size||seen.has(l.n[i][0]));
  var order=Array.from(new Set(rows)).sort((a,b)=>a-b);
  board.dataset.mode=l.mod||'flow';
  board.classList.toggle('still',reduce||st.paused);
  board.classList.toggle('dense',order.length>2);
  const focusIndex=board.contains(document.activeElement)?document.activeElement.dataset.node:null;
  board.innerHTML=l.n.map(function(n,i){
    var id=n[0],pos=slots[i],row=order.indexOf(pos[0])+1;
    if(rows.filter(r=>r===pos[0]).length===1)pos[1]=0;
    var state=dest.has(id)?'target':orig.has(id)?'source':hot.has(id)?'current':seen.has(id)?'past':full||!seen.size?'plain':'future';
    var symbol=PX.iconFor(n[1],n[2],n[3],k.id);
    return '<div role="button" tabindex="0" data-node="'+i+'" class="unit '+state+'" style="grid-row:'+(row||1)+';grid-column:'+(pos[1]||'1/-1')+'">'+
      PX.island(symbol,n[3],state)+'<div class="placard"><b>'+esc(n[1])+'</b>'+(n[2]?'<small>'+esc(n[2])+'</small>':'')+'</div></div>';
  }).join('');
  if(focusIndex!=null)board.querySelectorAll('.unit')[Number(focusIndex)]?.focus({preventScroll:true});
  // A jel alatti szöveg mindig vízszintes. A pályák az épületek oldalsó
  // csatlakozóit kötik össze, a hosszabb élek a címkéken kívül futnak.
  var origin=board.getBoundingClientRect();
  var boxes=new Map(l.n.map((n,i)=>{
    var r=board.children[i].querySelector('.island').getBoundingClientRect();
    return [n[0],{x:r.left-origin.left+r.width/2,y:r.top-origin.top+r.height*.59,
      port:r.width*.39,row:slots[i][0]}];
  }));
  var w=board.clientWidth,h=board.clientHeight,paths='',packets='';
  links.forEach(function({g,active}){
    var a=boxes.get(g[0]),b=boxes.get(g[1]),d;
    if(a===b)return;
    if(a.row===b.row){
      var dir=a.x<b.x?1:-1;
      d='M'+(a.x+dir*a.port)+' '+a.y+' L'+(b.x-dir*b.port)+' '+b.y;
    }else if(Math.abs(a.x-b.x)>w*.35){
      // Átlós kapcsolat két külön oszlop között, az állomások közti sávban.
      var toward=a.x<b.x?1:-1;
      d='M'+(a.x+toward*a.port)+' '+a.y+' H'+w/2+' V'+b.y+' H'+(b.x-toward*b.port);
    }else{
      var left=a.x+b.x<=w+1,sign=left?-1:1;
      var rail=left?12:w-12;
      var x1=a.x+sign*a.port,x2=b.x+sign*b.port;
      var dy=Math.sign(b.y-a.y)*Math.min(18,Math.abs(b.y-a.y)/5);
      d='M'+x1+' '+a.y+' L'+rail+' '+(a.y+dy)+' V'+(b.y-dy)+' L'+x2+' '+b.y;
    }
    paths+='<path d="'+d+'" fill="none" stroke="'+(active?'#1746a2':'#64748b')+'" stroke-width="'+(active?3:2)+'" stroke-linejoin="round" stroke-dasharray="'+(active?'7 3':'4 5')+'" marker-end="url(#'+(active?'now':'old')+')"/>';
    if(active){
      var move=reduce||st.paused?'':'<animateMotion path="'+d+'" dur="2.2s" repeatCount="'+(st.play?'indefinite':'2')+'" fill="freeze" keyPoints=".06;.93" keyTimes="0;1" calcMode="linear"/>';
      packets+='<g class="packet"><path d="M-10 -8H9V9L6 12H-10Z" fill="#d4a017" stroke="#0f172a"/><rect x="-9" y="-10" width="18" height="18" rx="3" fill="#f8fafc" stroke="#1746a2" stroke-width="2"/>'+PX.rects(icon(g),'u',1,-6,-7)+move+'</g>';
    }
  });
  board.insertAdjacentHTML('beforeend','<svg class="wires" aria-hidden="true" width="'+w+'" height="'+h+'"><defs>'+arrowMk('now','#1746a2')+arrowMk('old','#64748b')+'</defs>'+paths+packets+'</svg>');
  if(reduce||st.paused){
    var live=board.querySelectorAll('path[marker-end="url(#now)"]');
    board.querySelectorAll('.packet').forEach(function(el,i){
      var path=live[i],p=path.getPointAtLength(path.getTotalLength()*.46);
      el.setAttribute('transform','translate('+p.x+' '+p.y+')');
    });
  }
}

/* ---------- lejátszó ---------- */
var P=null; // aktuális lejátszó állapot
function stopSpeech(){try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}}
function huVoice(){try{var v=speechSynthesis.getVoices();for(var i=0;i<v.length;i++)if(/^hu/i.test(v[i].lang))return v[i]}catch(e){}return null}
function stopPlayer(){if(P){P.st.play=false;clearTimeout(P.st.t);stopSpeech();window.removeEventListener('keydown',P.key);P.observer.disconnect();P=null}}
window.addEventListener('readingchange',()=>{
  reduce=motion.matches||document.documentElement.classList.contains('still5');
  if(P)P.paint();
});
function mountPlayer(host,k,l){
  stopPlayer();
  var S=l.s,st={i:0,play:false,voice:true,speed:1,seen:{0:1},generation:0,all:false,paused:false,t:null};
  var hasSpeech=!!(window.speechSynthesis&&window.SpeechSynthesisUtterance);
  var modes={flow:'Folyamat',cycle:'Körfolyamat',layers:'Rétegek',split:'Elágazás',hub:'Központ'};
  host.innerHTML='<div class="scenehead"><span>'+esc(AK.dontesModok[l.mod]?.[0]||modes[l.mod]||modes.flow)+'</span><button data-a="all" aria-pressed="false">Teljes ábra</button></div>'
   +'<div class="stage"><div class="board" role="group" aria-label="'+esc(l.cim)+'"></div></div>'
   +'<div class="transfers" hidden></div>'
   +'<div class="cap" aria-live="polite"><div class="no"></div><div class="tx"></div></div>'
   +'<div class="ctl"><button type="button" data-a="prev" aria-label="Előző jelenet">◀</button><button type="button" class="go" data-a="play">▶ Lejátszás</button><button type="button" data-a="next" aria-label="Következő jelenet">▶</button>'
   +(hasSpeech?'<button type="button" class="tog" data-a="voice" aria-pressed="true" aria-label="Magyar felolvasás">Hang</button>':'')
   +'<button type="button" class="tog" data-a="speed" title="Sebesség">1×</button></div>'
   +'<div class="steps" role="group" aria-label="Jelenetek"></div><div class="warn" hidden></div>';
  var board=host.querySelector('.board'),no=host.querySelector('.no'),tx=host.querySelector('.tx'),stepsEl=host.querySelector('.steps'),warn=host.querySelector('.warn');
  var btn=function(a){return host.querySelector('[data-a="'+a+'"]')};
  S.forEach(function(_,i){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label',(i+1)+'. jelenet');b.textContent=i+1;b.onclick=function(){st.play=false;go(i)};stepsEl.appendChild(b)});
  const stage=host.querySelector('.stage');
  stepsEl.insertAdjacentHTML('afterend','<details class="compare5"><summary>Lépések összevetése</summary><div></div><button type="button">Előző lépés lejátszása</button></details>');
  const compare=host.querySelector('.compare5');
  compare.querySelector('button').onclick=()=>{st.play=true;go(st.i-1)};
  function compareSteps(){
    const a=st.i?st.i-1:0,b=Math.min(a+1,S.length-1);
    compare.querySelector('div').innerHTML=[...new Set([a,b])].map(i=>{
      const sc=S[i],name=id=>l.n.find(n=>n[0]===id)?.[1]||id;
      const trail=(sc.go||[]).map(g=>name(g[0])+' → '+name(g[1])).join(' · ')||(sc.on||[]).map(name).join(' · ');
      return '<section><strong>'+esc((i+1)+'. '+(sc.c||'jelenet'))+'</strong><p>'+esc(sc.t)+'</p><b>'+esc(trail)+'</b></section>';
    }).join('');
    compare.querySelector('button').disabled=st.i===0;
  }
  compareSteps();
  compare.ontoggle=()=>{if(compare.open)compareSteps()};
  function paint(){
    if(compare.open)compareSteps();
    drawScene(board,k,l,st);
    btn('all').setAttribute('aria-pressed',String(st.all));
    btn('all').textContent=st.all?'Lépésenként':'Teljes ábra';
    no.textContent=(st.i+1)+' / '+S.length+(S[st.i].c?' · '+S[st.i].c:'');
    tx.textContent=S[st.i].t;
    [].forEach.call(stepsEl.children,function(b,i){b.setAttribute('aria-current',i===st.i?'step':'false');b.className=(i===st.i?'on ':'')+(st.seen[i]?'seen':'')});
    btn('prev').disabled=st.i===0;
    btn('next').disabled=st.i===S.length-1;
    btn('play').textContent=st.play?'⏸ Szünet':(st.i===S.length-1?'↻ Újra':'▶ Lejátszás');
  }
  function finish(){
    if(Object.keys(st.seen).length===S.length&&!prog.done[key(k,l)]){
      const jump=document.querySelector('#jump45');
      if(jump)jump.textContent='Jelenetek kész · Tudáspróba →';
    }
  }
  function speakOrWait(){
    var generation=++st.generation;
    clearTimeout(st.t);stopSpeech();if(!st.play)return;
    var text=S[st.i].t,next=function(){if(!st.play)return;if(st.i<S.length-1){go(st.i+1)}else{st.play=false;finish();paint()}};
    var v=hasSpeech&&st.voice?huVoice():null;
    if(hasSpeech&&st.voice&&v){
      var u=new SpeechSynthesisUtterance(text);u.voice=v;u.lang=v.lang;u.rate=st.speed;
      var done=false,fin=function(){if(done||!st.play||generation!==st.generation)return;done=true;clearTimeout(st.t);st.t=setTimeout(next,450)};
      u.onboundary=function(e){
        if(done||generation!==st.generation||!st.play||reduce||e.name!=='word')return;
        const i=e.charIndex,j=i+(e.charLength||text.slice(i).match(/^\S+/)?.[0].length||0);
        const mark=document.createElement('mark');
        mark.textContent=text.slice(i,j);
        tx.replaceChildren(text.slice(0,i),mark,text.slice(j));
      };
      u.onend=fin;u.onerror=fin;speechSynthesis.speak(u);
      st.t=setTimeout(fin,Math.max(6000,text.length*140/st.speed)); // biztonsági tartalék
    }else{
      if(hasSpeech&&st.voice&&!v){warn.hidden=false;warn.textContent='Ezen az eszközön nincs magyar hang, ezért felolvasás nélkül, olvasási tempóban lépkedek. A szöveg végig látszik.'}
      st.t=setTimeout(next,Math.max(3800,text.length*62)/st.speed);
    }
  }
  function reveal(){
    if(innerWidth>740||document.body.classList.contains('cinema'))return;
    var top=host.getBoundingClientRect().top;
    if(top<68||top>105)window.scrollBy(0,top-76);
  }
  function go(i){
    st.paused=false;st.i=Math.max(0,Math.min(S.length-1,i));st.seen[st.i]=1;
    if(st.i===S.length-1&&!st.play)finish();
    paint();reveal();speakOrWait();
  }
  function toggle(){
    if(st.play){st.paused=true;st.play=false;clearTimeout(st.t);stopSpeech();paint();return}
    if(st.i===S.length-1)st.i=0;
    st.paused=false;st.play=true;st.seen[st.i]=1;paint();reveal();speakOrWait();
  }
  host.addEventListener('click',function(e){
    var b=e.target.closest('[data-a]');if(!b)return;var a=b.dataset.a;
    if(a==='all'){st.all=!st.all;paint();reveal()}
    else if(a==='prev'){st.play=false;go(st.i-1)}
    else if(a==='next'){st.play=false;go(st.i+1)}
    else if(a==='play')toggle();
    else if(a==='voice'){st.voice=!st.voice;b.setAttribute('aria-pressed',st.voice);b.textContent=st.voice?'Hang':'Néma';if(st.play)speakOrWait()}
    else if(a==='speed'){st.speed=st.speed===1?1.25:st.speed===1.25?1.5:1;b.textContent=st.speed+'×';if(st.play)speakOrWait()}
  });
  // A csomópont első magyarázatára ugrás után a rajz újraépül.
  function inspect(e){
    const node=e.target.closest('[data-node]');
    if(!node||e.type==='keydown'&&!['Enter',' '].includes(e.key))return;
    e.preventDefault();e.stopPropagation();
    const i=Number(node.dataset.node),id=l.n[i][0];
    const scene=S.findIndex(s=>s.on?.includes(id)||s.go?.some(g=>g.slice(0,2).includes(id)));
    if(scene<0)return;
    st.play=false;go(scene);
    board.querySelector('[data-node="'+i+'"]').focus({preventScroll:true});
  }
  board.addEventListener('keydown',inspect);
  board.addEventListener('click',inspect);
  var startX,startY;
  host.querySelector('.cap').addEventListener('touchstart',function(e){
    startX=e.touches.length===1?e.touches[0].clientX:null;
    startY=e.touches[0].clientY;
  },{passive:true});
  host.querySelector('.cap').addEventListener('touchend',function(e){
    if(startX==null)return;
    var dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY;
    if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*2){st.play=false;go(st.i+(dx<0?1:-1))}
    startX=null;
  },{passive:true});
  // Gyakorlás a tényleges jelenetadatokból. Azonos küldő és csomag
  // esetén az adott jelenet minden érvényes címzettjét elfogadjuk.
  const rounds=S.flatMap((scene,i)=>{
    const groups=new Map();
    for(const [from,to,label] of scene.go||[]){
      const key=JSON.stringify([from,label]);
      if(!groups.has(key))groups.set(key,{i,from,label,targets:new Set()});
      groups.get(key).targets.add(to);
    }
    return [...groups.values()].filter(r=>r.targets.size<l.n.length);
  });
  if(rounds.length){
    const trace=document.createElement('details');
    trace.className='trace34';
    trace.innerHTML='<summary>Csomagnyomozó · '+rounds.length+' feladat</summary><div></div>';
    host.after(trace);
    const panel=trace.querySelector('div');
    let round=0;
    function ask(){
      const r=rounds[round],source=l.n.find(n=>n[0]===r.from);
      panel.innerHTML='<strong tabindex="-1">'+(round+1)+' / '+rounds.length+' · '+(r.i+1)+'. jelenet</strong>'+
        '<p>'+PX.svg(PX.pktIcon(r.label,k.id),'u',2)+' '+esc(source[1])+' → <b>'+esc(r.label)+'</b> → ?</p>'+
        '<p>Melyik állomás kapja meg a csomagot?'+(r.targets.size>1?' Több jó válasz is van.':'')+'</p>'+
        l.n.map((n,j)=>'<button data-pick="'+j+'">'+esc(n[1])+'</button>').join('')+
        '<p role="status"></p><button class="replay">Jelenet mutatása</button><button class="advance" hidden>'+(round+1===rounds.length?'Új kör':'Következő csomag')+'</button>';
      const output=panel.querySelector('[role=status]'),advance=panel.querySelector('.advance');
      panel.querySelectorAll('[data-pick]').forEach((b,j)=>b.onclick=()=>{
        if(!r.targets.has(l.n[j][0])){
          output.textContent='Próbáld újra! '+(l.n[j][0]===r.from?'Ez a küldő.':'Figyeld meg a nyíl irányát a jelenetben.');
          return;
        }
        output.textContent='Helyes! '+S[r.i].t;
        advance.hidden=false;
        panel.querySelectorAll('[data-pick]').forEach(x=>x.disabled=true);
        advance.focus({preventScroll:true});
      });
      panel.querySelector('.replay').onclick=()=>{
        st.play=false;go(r.i);stepsEl.children[r.i].focus({preventScroll:true});
        host.scrollIntoView({block:'center'});
      };
      advance.onclick=()=>{round=(round+1)%rounds.length;ask();panel.querySelector('strong').focus()};
    }
    trace.addEventListener('toggle',()=>{if(trace.open&&!panel.firstChild)ask()});
  }
  var keyH=function(e){
    if(document.querySelector('dialog[open]')||e.target===stage||e.altKey||e.ctrlKey||e.metaKey||side.classList.contains('open'))return;
    if(/INPUT|TEXTAREA|SELECT/.test((e.target.tagName||'')))return;
    if(e.key==='ArrowRight'){st.play=false;go(st.i+1)}
    else if(e.key==='ArrowLeft'){st.play=false;go(st.i-1)}
    else if(e.key===' '&&!e.target.closest('button,a,summary,[contenteditable]')){e.preventDefault();toggle()}
  };
  window.addEventListener('keydown',keyH);
  // A jelenet magasságváltásakor a paint már felrajzolta az éleket.
  // Ugyanazon szélességnél a második rajzolás elvenné a billentyűfókuszt.
  let measured=board.clientWidth;
  var observer=new ResizeObserver(function(){
    if(!P||P.st!==st||measured===board.clientWidth)return;
    measured=board.clientWidth;
    drawScene(board,k,l,st);
  });
  document.fonts.ready.then(()=>{if(P?.st===st)drawScene(board,k,l,st)});
  observer.observe(board);
  P={st:st,key:keyH,observer:observer,paint:paint};

  paint();
}

/* ---------- oldalak ---------- */
const lessonIndex=new Map();
KS.forEach(k=>k.leckek.forEach((l,i)=>lessonIndex.set(key(k,l),{k,l,i})));
function find(kid,lid){return lessonIndex.get(kid+'/'+lid)||null}
function kdone(k){var n=0;k.leckek.forEach(function(l){if(prog.done[key(k,l)])n++});return n}
function sideLinks(k,ls,cur){
  var h='';
  ls.forEach(function(l){var d=prog.done[key(k,l)];
      h+='<a href="#/l/'+esc(k.id)+'/'+esc(l.id)+'" class="'+(d?'done ':'')+(cur[2]===k.id&&cur[3]===l.id?'on':'')+'"><span class="ck">'+(d?'✓':'')+'</span><span>'+esc(l.cim)+'</span></a>'});
  return h;
}
function renderSide(){
  var q=(side.dataset.q||'').toLowerCase(),cur=location.hash.split('/');
  var h='<a class="home-link'+(!cur[1]?' on':'')+'" href="#/">⌂ Kezdőlap</a><a class="home-link'+(cur[1]==='ismetles'?' on':'')+'" href="#/ismetles">↻ Ismétlés</a><input class="search" id="q" type="search" placeholder="Lecke keresése…" aria-label="Lecke keresése" value="'+esc(side.dataset.q||'')+'">';
  KS.forEach(function(k,ki){
    var open=!!q||cur[2]===k.id;
    var ls=!q?k.leckek:k.leckek.filter(function(l){return l.cim.toLowerCase().indexOf(q)>=0});
    if(q&&!ls.length)return;
    h+='<div class="kur acc-'+esc(k.szin)+(open?' open':'')+'" data-k="'+esc(k.id)+'"><button type="button" aria-expanded="'+open+'"><span class="num">'+(ki+1)+'</span><span class="mt">'+esc(k.cim)+'<br><span class="mp">'+kdone(k)+' / '+k.leckek.length+' lecke</span></span><span class="chev">▶</span></button><div class="lv">';
    if(open)h+=sideLinks(k,ls,cur);
    h+='</div></div>'});
  side.innerHTML=h;
  var qi=$('#q');qi.addEventListener('input',function(){side.dataset.q=qi.value;var pos=qi.selectionStart;renderSide();var n=$('#q');n.focus();n.setSelectionRange(pos,pos)});
}
side.addEventListener('click',function(e){
  var b=e.target.closest('.kur>button');if(b){
    const row=b.parentNode,list=row.querySelector('.lv');
    if(!list.childElementCount){
      const k=KS.find(c=>c.id===row.dataset.k);
      list.innerHTML=sideLinks(k,k.leckek,location.hash.split('/'));
    }
    b.setAttribute('aria-expanded',String(row.classList.toggle('open')));return
  }
  if(e.target.closest('a'))closeMenu()});
function closeMenu(){side.classList.remove('open');$('#scrim').classList.remove('on');$('#menu-btn').setAttribute('aria-expanded','false')}
$('#menu-btn').onclick=function(){var o=side.classList.toggle('open');$('#scrim').classList.toggle('on',o);this.setAttribute('aria-expanded',o)};
$('#scrim').onclick=closeMenu;

function ring(d,t,c){var r=15,L=2*Math.PI*r,f=t?d/t:0;
  return '<svg class="ring" viewBox="0 0 40 40" width="44" height="44" aria-hidden="true"><circle cx="20" cy="20" r="'+r+'" fill="none" stroke="#e2e8f0" stroke-width="4"/><circle cx="20" cy="20" r="'+r+'" fill="none" stroke="'+c+'" stroke-width="4" stroke-linecap="round" stroke-dasharray="'+(f*L).toFixed(1)+' '+L.toFixed(1)+'" transform="rotate(-90 20 20)"/></svg>'}
function card(k,i){var d=kdone(k),n=k.leckek.length,first=k.leckek.filter(function(l){return !prog.done[key(k,l)]})[0]||k.leckek[0],kd=PX.kindOfCourse(k);
  return '<a class="card acc-' +esc(k.szin)+'" href="#/l/'+esc(k.id)+'/'+esc(first.id)+'"><div class="ch"><span class="cic">'+Finish.cover(k)+'</span><h3>'+esc(k.cim)+'</h3></div><p>'+esc(k.leiras)+'</p>'+PX.bar(d,n,(PX.KC[kd]||PX.KC.x).a)+'<div class="meta">'+n+' lecke · '+d+' kész'+(d===n?' ★':'')+'</div></a>'}

function byId(id){for(var i=0;i<KS.length;i++)if(KS[i].id===id)return KS[i];return null}
function nextUndone(k){return k.leckek.filter(function(l){return !prog.done[key(k,l)]})[0]}
function home(){
  stopPlayer();
  var T=total(),D=doneCount(),sn=streak(),du=dueList(),start=prog.last&&find.apply(null,prog.last.split('/'));
  var first=start||{k:KS[0],l:KS[0].leckek[0]};
  if(start&&prog.done[prog.last]){
    var order=KS.slice(KS.indexOf(start.k)).concat(KS.slice(0,KS.indexOf(start.k)));
    for(var ix=0;ix<order.length;ix++){
      var candidate=order[ix],pending=nextUndone(candidate);
      if(pending){first={k:candidate,l:pending};break}
    }
  }
  var path=academy.campus.selected();
  var chosen=false;
  try{chosen=JSON.parse(localStorage.getItem('skolix-career'))===path.id}catch{}
  if(chosen){
    var candidateLesson=academy.campus.routeItems(path).find(x=>!prog.done[x.id]);
    if(candidateLesson)first=candidateLesson;
  }
  var h='<div class="hero campus today"><div class="eyebrow">SKOLIX 5.0 / '+(chosen?esc(path.cim):'MAI KÜLDETÉS')+'</div>'+
    '<h1>'+(start||chosen?'Innen <em>folytasd</em>':'Indulj <em>felfedezni!</em>')+'</h1>'+
    '<div class="art">'+academy.universe.preview()+'</div>'+
    '<p><strong>'+esc(first.l.cim)+'</strong><br>'+esc(first.k.cim)+' · '+first.l.s.length+' jelenet</p>';
  h+='<div class="launch"><a href="#/l/'+esc(first.k.id)+'/'+esc(first.l.id)+'">▶ '+(start||chosen?(D===T?'Újranézem':'Folytatás'):'Első lecke')+'</a><a href="#/orbit">Mai terv →</a></div>';
  h+='<div class="stats"><div><b>'+KS.length+'</b><span>kurzus</span></div><div><b>'+T+'</b><span>lecke</span></div><div><b>'+D+'</b><span>kész</span></div><div><b>'+sn+'</b><span>napos sorozat</span></div></div></div>';
  h+='<nav class="daily" aria-label="Napi gyakorlás"><a href="#/ismetles">'+(du.length?du.length+' ismétlés':'Ismétlés')+'</a><a href="#/world">Tudásváros</a><a href="#/forge">Műhely</a></nav>';
  h+='<a class="case4" href="#/company">'+PX.island('chart','s','target')+'<span><small>DUNATEL · 3 HÓNAP</small><strong>Zárd le a negyedévet!</strong>Szűrd ki a dupla számlát, és készíts vezetői riportot.</span><b>→</b></a>';
  h+='<a class="repairs45" href="#/javitas">Javítóműhely · '+Object.keys(Mastery.pending()).length+' lecke →</a>';
  h+=academy.orbit.menu()+'<details class="more4"><summary>További eszközök és karrierutak</summary>'+academy.campus.menu()+academy.studio.nav()+'</details>';
  h+='<a class="feature" href="#/riport">'+PX.island('chart','t','target')+'<span><small>RIPORTMŰHELY</small><b>Mentsd meg a havi riportot!</b><span>3 hónap · 3 döntés havonta</span></span><strong aria-hidden="true">→</strong></a>';
  h+='<nav class="tools5"><a href="#/muhely">Felfedező · Keresés és szakmai utak →</a></nav>';
  const goal5=[1,10,50,100,250,500].find(n=>n>D);
  h+='<p class="goal5">'+esc(goal5?"Új városi torony · még "+(goal5-D)+" lecke":"Mind a hat városi tornyod felépült.")+'</p>';
  h+=academy.shortcuts();
  var act='';
  act+='<a class="act acc-gold" href="#/ismetles"><span class="al">Ismétlés</span><b>'+(du.length?du.length+' kérdés esedékes':'Nincs esedékes kérdés')+'</b><span>Amit megválaszoltál, a megfelelő időközönként újra elétted lesz.</span></a>';
  h+='<div class="acts">'+act+'</div>';
  /* útvonalak */
  h+='<details class="more4 tracks45"><summary id="paths" tabindex="0">Tanulási útvonalak · '+AK.utak.length+'</summary><div class="paths">';
  (window.AK.utak||[]).forEach(function(u){var ks=u.k.map(byId).filter(Boolean),t=0,d=0;ks.forEach(function(k){t+=k.leckek.length;d+=kdone(k)});
    var nx=null;for(var i=0;i<ks.length&&!nx;i++){var l=nextUndone(ks[i]);if(l)nx={k:ks[i],l:l}}
    h+='<div class="path"><div class="pt">'+(ks.length?PX.svg(PX.courseIcon(ks[0]),PX.kindOfCourse(ks[0]),3):'')+'<b>'+esc(u.cim)+'</b><span>'+d+' / '+t+'</span></div><p>'+esc(u.leiras)+'</p><div class="pb"><i style="width:'+(t?d/t*100:0)+'%"></i></div><div class="pk2">'+ks.map(function(k){return '<a class="pill acc-' +esc(k.szin)+(kdone(k)===k.leckek.length?' dn':'')+'" href="#/l/'+esc(k.id)+'/'+esc(k.leckek[0].id)+'">'+esc(k.cim)+'</a>'}).join('')+'</div>'+(nx?'<a class="go2" href="#/l/'+esc(nx.k.id)+'/'+esc(nx.l.id)+'">Tovább: '+esc(nx.l.cim)+' →</a>':'<span class="go2 fin">Útvonal teljesítve ✓</span>')+'</div>'});
  h+='</div></details>';
  /* könyvjelzők */
  var bm=[];KS.forEach(function(k){k.leckek.forEach(function(l){if(prog.bm[key(k,l)])bm.push({k:k,l:l})})});
  if(bm.length){h+='<h2 class="sec">Könyvjelzők</h2><div class="bms">'+bm.map(function(x){return '<a class="bm acc-'+esc(x.k.szin)+'" href="#/l/'+esc(x.k.id)+'/'+esc(x.l.id)+'">★ '+esc(x.l.cim)+'<span>'+esc(x.k.cim)+'</span></a>'}).join('')+'</div>'}
  h+='<h2 class="sec">Kiemelt kurzusok</h2><div class="cards">';
  KS.slice(0,6).forEach(function(k,i){h+=card(k,i)});
  h+='<a class="jump" href="#/learn">Összes kurzus és keresés →</a>';
  h+='</div><div class="tools"><b>Haladás mentése</b><span>A haladás csak ebben a böngészőben él. Mentsd el fájlba, hogy másik eszközön vagy törlés után is megvan.</span><div><button type="button" id="exp">Mentés fájlba</button><button type="button" id="imp">Betöltés fájlból</button><input type="file" id="impf" accept="application/json,.json" hidden></div></div>';
  h+='<div class="note">Saját magyar tananyag: a szövegeket, a jeleneteket és a diagramokat külön írtuk. Oktatási célú összefoglalók, a szolgáltatások működése idővel változhat.</div>';
  main.innerHTML=h;main.querySelectorAll('[data-ward]').forEach(b=>b.onclick=()=>location.hash='/world/'+b.dataset.ward);document.title='SKOLIX — narrált, interaktív leckék magyarul';renderSide();window.scrollTo(0,0);
  $('#exp').onclick=function(){try{var b=new Blob([JSON.stringify(prog)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='ai-kurzus-haladas-'+ymd(new Date())+'.json';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500);toast('Mentve')}catch(e){toast('A mentés nem sikerült')}};
  $('#imp').onclick=function(){$('#impf').click()};
  $('#impf').onchange=function(){var thisInput=this,f=this.files[0];if(!f)return;if(f.size>2e6){toast('A fájl túl nagy');return}
    var r=new FileReader();r.onload=function(){if(!document.contains(thisInput))return;try{var data=JSON.parse(r.result);
      if(!data||typeof data.done!=='object'||!data.done||Array.isArray(data.done))throw Error();
      var v=norm(data);
      /* csak ismert leckékre vonatkozó kulcsokat veszünk át, az adat nem utasítás */
      var ok=Object.create(null);KS.forEach(function(k){k.leckek.forEach(function(l){ok[key(k,l)]=1})});
      Object.keys(v.done).forEach(function(x){if(ok[x]&&v.done[x])prog.done[x]=1});
      Object.keys(v.bm).forEach(function(x){if(ok[x]&&v.bm[x])prog.bm[x]=1});
      Object.keys(v.quiz).forEach(function(x){var q=v.quiz[x];if(ok[x]&&q&&[q.b,q.d,q.n,q.ok].every(n=>Number.isSafeInteger(n)&&n>=0)&&q.ok<=q.n&&q.d<8640000000000000&&(!prog.quiz[x]||prog.quiz[x].d<q.d))prog.quiz[x]={b:Math.max(0,Math.min(4,q.b)),d:+q.d,n:q.n,ok:q.ok}});
      if(!prog.last&&ok[v.last])prog.last=v.last;
      v.days.forEach(function(d){if(prog.days.indexOf(d)<0)prog.days.push(d)});prog.days.sort();
      if(save(prog))toast('Betöltve');updProg();home()}catch(e){toast('Ez nem haladás-fájl')}};r.readAsText(f)};
}

function shuffleOptions(){
  var box=$('#quiz');
  if(!box)return;
  var options=Array.from(box.querySelectorAll('.opt'));
  for(var i=options.length-1;i>0;i--){
    var j=Math.floor(Math.random()*(i+1));
    [options[i],options[j]]=[options[j],options[i]];
  }
  options.forEach(b=>box.insertBefore(b,box.querySelector('.why')));
}
function review(){
  stopPlayer();var due=dueList(),h='<article class="lesson acc-gold"><div class="crumb"><a href="#/">SKOLIX</a> › Ismétlés</div><h1>Ismétlés</h1>';
  if(!due.length){var next=null,now=Date.now();KS.forEach(function(k){k.leckek.forEach(function(l){var q=prog.quiz[key(k,l)];if(q&&(!next||q.d<next))next=q.d})});
    h+='<p class="sum">Most nincs esedékes kérdés. '+(next?'A következő '+Math.max(1,Math.ceil((next-now)/86400000))+' nap múlva jön.':'Az ellenőrző kérdések megválaszolása után itt jelennek meg újra, egyre ritkábban.')+'</p><div class="nav2"><a href="#/">Vissza a kezdőlapra</a></div></article>';main.innerHTML=h;renderSide();return}
  var it=due[0],l=it.l,k=it.k;
  h+='<p class="sum">'+due.length+' kérdés esedékes. Ami jól megy, egyre ritkábban jön elő.</p><div class="blk"><div class="quiz acc-' +esc(k.szin)+'" id="quiz"><div class="from">'+esc(k.cim)+' › '+esc(l.cim)+'</div><div class="q">'+esc(l.q.k)+'</div>'+l.q.v.map(function(v,j){return '<button type="button" class="opt" data-j="'+j+'">'+esc(v)+'</button>'}).join('')+'<div class="why" hidden></div><div class="nav2" id="rn" hidden><a href="#/ismetles" data-r="1">Következő kérdés →</a><a href="#/l/'+esc(k.id)+'/'+esc(l.id)+'">Lecke újranézése</a></div></div></div></article>';
  main.innerHTML=h;document.title='Ismétlés — SKOLIX';renderSide();window.scrollTo(0,0);
  shuffleOptions();
  var qz=$('#quiz');qz.addEventListener('click',function(e){var b=e.target.closest('.opt');if(!b||qz.dataset.d)return;qz.dataset.d=1;var j=+b.dataset.j;
    [].forEach.call(qz.querySelectorAll('.opt'),function(o){var x=Number(o.dataset.j);o.disabled=true;if(x===l.q.h)o.classList.add('ok');else if(x===j)o.classList.add('bad')});
    var w=qz.querySelector('.why');w.hidden=false;w.tabIndex=-1;w.textContent=(j===l.q.h?'Jó válasz. ':'Nem egészen. ')+l.q.m;w.focus();recQuiz(k,l,j===l.q.h);Mastery.record(key(k,l),0,j===l.q.h);$('#rn').hidden=false;
    $('#rn a[data-r]').addEventListener('click',function(ev){ev.preventDefault();review()})})}

function lesson(kid,lid){
  var f=find(kid,lid);if(!f){location.hash='#/';return}
  var k=f.k,l=f.l,i=f.i,prev=k.leckek[i-1],next=k.leckek[i+1];
  prog.last=key(k,l);save(prog);
  var bm=!!prog.bm[key(k,l)];
  var h='<article class="lesson acc-' +esc(k.szin)+'"><div class="crumb"><a href="#/">SKOLIX</a> › '+esc(k.cim)+' › '+(i+1)+'. lecke</div><div class="lh"><h1>'+esc(l.cim)+'</h1><button type="button" class="star" id="bm" aria-pressed="'+bm+'" aria-label="Könyvjelző">'+(bm?'★':'☆')+'</button></div><p class="sum">'+esc(l.o)+'</p><div class="player" id="player"></div>';
  h+='<div class="blk script"><h2>A lecke szövege</h2><ol>'+l.s.map(function(s){return '<li>'+(s.c?'<b>'+esc(s.c)+'.</b> ':'')+esc(s.t)+'</li>'}).join('')+'</ol></div>';
  if(l.r&&l.r.length)h+='<div class="blk"><h2>Amit érdemes megjegyezni</h2><ul>'+l.r.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul></div>';
  h+='<div class="blk"><h2>Tudáspróba</h2><p>Három helyes válasszal teljesíted a leckét. Az első kérdés az ismétlőbe is bekerül.</p><div class="quiz" id="quiz"></div></div>';
  var sug=next||nextUndone(k),nk=null;
  if(!sug){for(var q=1;q<KS.length&&!nk;q++){var kk=KS[(KS.indexOf(k)+q)%KS.length],u=nextUndone(kk);if(u)nk={k:kk,l:u}}}
  h+='<div class="nav2">'+(prev?'<a href="#/l/'+esc(k.id)+'/'+esc(prev.id)+'">← '+esc(prev.cim)+'</a>':'<span></span>')+(next?'<a href="#/l/'+esc(k.id)+'/'+esc(next.id)+'">'+esc(next.cim)+' →</a>':'<a href="#/">Vissza a kezdőlapra</a>')+'</div>';
  if(!next){h+='<div class="done-box">'+(sug?'<b>Van még kihagyott lecke ebben a kurzusban.</b> <a href="#/l/'+esc(k.id)+'/'+esc(sug.id)+'">'+esc(sug.cim)+' →</a>':'<b>Ezt a kurzust végigjártad ✓</b>'+(nk?' <a href="#/l/'+esc(nk.k.id)+'/'+esc(nk.l.id)+'">Javasolt következő: '+esc(nk.k.cim)+' → '+esc(nk.l.cim)+'</a>':''))+'</div>'}
  h+='</article>';
  main.innerHTML=h;document.title=l.cim+' — SKOLIX';
  mountPlayer($('#player'),k,l);
  academy.tools(k,l);
  const study=document.createElement('nav');
  study.className='tools5';study.setAttribute('aria-label','Tanulási segédletek');
  study.innerHTML='<button>Betűméret</button><a href="#/muhely/'+esc(k.id)+'/'+esc(l.id)+'">Kapcsolódó fogalmak</a><button id="clip5">Jelenet a jegyzetbe</button><button>Nyomtatás</button>';
  study.firstChild.onclick=Reading.open;
  study.lastChild.onclick=()=>window.print();
  $('#player').after(study);
  $('#clip5').onclick=()=>{
    const memo=$('#memo'),i=P.st.i;
    const selection=window.getSelection();
    const part=selection&&$('#player .tx').contains(selection.anchorNode)&&$('#player .tx').contains(selection.focusNode)?selection.toString().trim():'';
    const line='['+(i+1)+'. jelenet] '+(part||l.s[i].t);
    if(memo.value.includes(line))return toast('Már szerepel a jegyzetben.');
    const value=[memo.value,line].filter(Boolean).join('\n');
    if(value.length>3000)return toast('A jegyzet megtelt.');
    memo.value=value;
    memo.dispatchEvent(new Event('input'));
    toast($('#saveNote').textContent);
  };
  $('#bm').onclick=function(){var on=!prog.bm[key(k,l)];if(on)prog.bm[key(k,l)]=1;else delete prog.bm[key(k,l)];save(prog);this.setAttribute('aria-pressed',on);this.textContent=on?'★':'☆';toast(on?'Könyvjelző felvéve':'Könyvjelző törölve')};
  const host=$('#quiz');
  $('#player').insertAdjacentHTML('beforebegin','<div class="study45"><button id="jump45">'+(prog.done[key(k,l)]?'✓ Teljesítve · Gyakorlás':'Ezt már tudom · Tudáspróba →')+'</button></div>');
  $('#jump45').onclick=()=>{
    if(P?.st.play)$('#player [data-a=play]').click();
    host.querySelector('.opt:not(:disabled), .next45:not([hidden])')?.focus({preventScroll:true});
    host.scrollIntoView({block:'start'});
  };
  Mastery.mount({host,k,l,esc,recQuiz,toast,complete(){
    if(prog.done[key(k,l)])return;
    prog.done[key(k,l)]=1;addDay();save(prog);updProg();renderSide();
    $('#jump45').textContent='✓ Teljesítve · Gyakorlás';
    const box=main.querySelector('.done-box');
    if(box&&sug===l)box.textContent='Ezt a kurzust végigjártad ✓';
    toast('Lecke teljesítve ✓');
  }});
  renderSide();window.scrollTo(0,0);
}

const academy=window.Skolix({KS,main,esc,card,prog,key,kdone,streak,total,doneCount,dueList,toast,ymd});
function route(){
  var p=location.hash.replace(/^#\/?/,'').split('/');
  closeMenu();
  if(document.body.classList.contains('cinema'))$('#focusmode').click();
  academy.nav(p[0]);
  if(p[0]==="vallalat"){stopPlayer();renderSide();Project5(main,esc);window.scrollTo(0,0);return}
  if(p[0]==="muhely"){stopPlayer();renderSide();Explore.open({main,esc,prog,lessonIndex,find,ymd},p);window.scrollTo(0,0);return}
  if(academy.has(p[0])){
    stopPlayer();renderSide();academy.open(p);window.scrollTo(0,0);return;
  }
  if(p[0]==='paths'){if(!$('#paths'))home();$('#paths').parentElement.open=true;$('#paths').focus();$('#paths').scrollIntoView();return}
  if(p[0]==='l'&&p[1]&&p[2])lesson(p[1],p[2]);else if(p[0]==='ismetles')review();else home();
}
window.addEventListener('hashchange',route);
updProg();route();
})();
