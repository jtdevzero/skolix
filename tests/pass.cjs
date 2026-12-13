const assert=require('node:assert/strict');
module.exports=async function pass(page){
 const correct=await page.evaluate(()=>{
   const [,,kid,lid]=location.hash.split('/');
   const k=AK.kurzusok.find(k=>k.id===kid),l=k.leckek.find(l=>l.id===lid);
   return Mastery.questions(k,l).map(q=>q.h);
 });
 for(const [j,h] of correct.entries()){
   if(j)await page.click('#quiz .next45');
   await page.click('#quiz [data-j="'+h+'"]');
 }
 assert.match(await page.innerText('#quiz .why'),/3 \/ 3/);
};
