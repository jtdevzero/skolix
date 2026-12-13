'use strict';
window.Reading=(()=>{
 const $=s=>document.querySelector(s),root=document.documentElement;
 const dialog=$('#reading5'),type=$('#type5'),size=$('#size5'),still=$('#still5');
 const key='skolix-reading-v1';
 function apply(){
   root.dataset.type=type.value;
   root.style.setProperty('--reading',Math.max(+size.value,type.value==='reader'?19:17)+'px');
   root.classList.toggle('still5',still.checked);
   window.dispatchEvent(new Event('resize'));
   window.dispatchEvent(new Event('readingchange'));
 }
 try{
   const prefs=JSON.parse(localStorage.getItem(key));
   if(prefs){
     if(['classic','premium','reader'].includes(prefs.type))type.value=prefs.type;
     if(['17','19','22','26'].includes(prefs.size))size.value=prefs.size;
     still.checked=prefs.still===true;
   }
 }catch{}
 apply();
 dialog.onchange=()=>{
   apply();
   try{localStorage.setItem(key,JSON.stringify({type:type.value,size:size.value,still:still.checked}))}catch{}
 };
 function open(){dialog.showModal()}
 $('#aa5').onclick=open;
 document.addEventListener('visibilitychange',()=>root.classList.toggle('idle5',document.hidden));
 return {open};
})();
