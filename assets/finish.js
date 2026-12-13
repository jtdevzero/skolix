'use strict';
window.Finish=(()=>{
 const books='doc search table filter code file chart chart coin clock building doc phone chat robot book branch clock task db'.split(' ');
 const courseNames=AK.kurzusok.filter(k=>k.id.startsWith('dontes-')).map(k=>k.id);
 function symbol(k){
   if(k.id.startsWith('dontes-'))return books[courseNames.indexOf(k.id)];
   if(k.id.startsWith('muhely-')){
     const t=k.cim.toLowerCase();
     if(/sql|tábla|kulcs|adat/.test(t))return 'db';
     if(/díj|keret|költség|ár|kiadás/.test(t))return 'coin';
     if(/riport|terv|eredmény|mutató/.test(t))return 'chart';
     if(/agent|modell/.test(t))return 'robot';
     if(/python|teszt/.test(t))return 'code';
     return ({split:'branch',flow:'gear',layers:'stack'})[k.leckek[1].mod]||'book';
   }
   return PX.courseIcon(k);
 }
 function cover(k){
   const index=AK.kurzusok.indexOf(k)+1;
   const kind=['u','t','s','a'][index%4];
   const color=['#1546b8','#006b50','#921c43','#1546b8'][index%4];
   const stripes=Array.from({length:7},(_,i)=>'<path d="M'+(15+i*8)+' 54v-'+((index>>i&1)?9:4)+'"/>').join('');
   return '<svg class="cover45" aria-hidden="true" viewBox="0 0 88 72">'+
     '<path d="M3 47 44 26 85 47v5L44 71 3 52Z" fill="#cbd5e1" stroke="#334155"/>'+
     '<path d="M3 47 44 27 85 47 44 66Z" fill="#f1f5f9" stroke="#334155"/>'+
     '<g transform="translate(6 -7) skewY(0)" stroke="#0f172a" stroke-linejoin="round" stroke-width="1.6">'+
     '<rect x="8" y="17" width="60" height="46" rx="6" fill="'+color+'"/>'+
     '<rect x="8" y="12" width="60" height="46" rx="6" fill="#f8fafc"/>'+
     '<path d="M16 12v45" stroke="'+color+'" stroke-width="5"/>'+
     '<g stroke="'+color+'" stroke-width="4">'+stripes+'</g></g>'+
     PX.rects(symbol(k),kind,3,31,9)+'<path d="M67 5v15l-4-3-4 3V5" fill="#e8b52d" stroke="#0f172a"/></svg>';
 }
 function certificate(course,score,date,esc){
   const title=course?.cim||'Vegyes gyakorlóvizsga';
   return '<div class="award45"><img src="icon.svg" width="72" height="72" alt=""><p class="eyebrow">SKOLIX · '+esc(date)+'</p><h2>Teljesítési igazolás</h2><h3>'+esc(title)+'</h3><p>'+score+' / '+score+' helyes válasz az első körben</p><p>Önálló gyakorlás · nem hivatalos képesítés</p></div><div class="study45"><button id="print">Nyomtatás / PDF</button><button id="save45">Igazolás letöltése</button></div>';
 }
 function download(){
   const award=document.querySelector('.award45');
   const a=document.createElement('a');
   const text=award.innerText.split('\n').filter(Boolean);
   const html='<!doctype html><html lang="hu"><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Skolix</title><style>body{background:#f8fafc;color:#0f172a;text-align:center;font:18px/1.6 system-ui;margin:6%;padding:5%;border:5px double #1546b8}h1{color:#006b50;font-size:1.6em}p{overflow-wrap:anywhere}</style><body>';
   const page=document.createElement('section');
   text.forEach((s,i)=>{const el=document.createElement(i===1?'h1':'p');el.textContent=s;page.append(el)});
   a.href=URL.createObjectURL(new Blob([html,page.outerHTML,'</body></html>'],{type:'text/html;charset=utf-8'}));
   a.download='skolix-igazolas.html';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
 }
 return {cover,certificate,download};
})();
