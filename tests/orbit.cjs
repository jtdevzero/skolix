const assert=require('node:assert/strict');
const path=require('node:path');
const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.PW_CHROMIUM||undefined});
 try{
 for(const [width,height] of [[390,844],[1280,900]]){
   const url='https://course.test/skolix/',errors=[];
   const p=await browser.newPage({viewport:{width,height},reducedMotion:'reduce',hasTouch:width===390});
   p.setDefaultTimeout(6000);
   p.on('pageerror',e=>errors.push(String(e)));
   p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
   await p.route('**/*',r=>{
     const u=r.request().url();
     if(!u.startsWith(url)){errors.push(u);return r.abort()}
     return r.fulfill({path:path.join(__dirname,'..',u.slice(url.length).split('?')[0]||'index.html')});
   });
   const go=async(hash,sel)=>{
     await p.goto(url+'#/'+hash);
     await p.waitForSelector(sel);
     assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),hash);
   };
   await go('orbit','#schools4');
   assert.equal(await p.locator('#schools4 article').count(),15);
   for(const n of [5,15,30]){
     await p.click('[data-time="'+n+'"]');
     assert.equal(await p.locator('#queue4 article').count(),n/5);
   }
   await go('models/0','#range4');
   const expected=[95,3,15,2,10,1,15,3,3,850,440,16,120,8,0];
   for(const [i,result] of expected.entries()){
     await p.selectOption('#sim4',String(i));
     await p.waitForFunction(i=>document.querySelector('#sim4').selectedIndex===i&&location.hash==='#/models/'+i,i);
     await p.waitForFunction(i=>document.querySelector("#plot4").dataset.model===String(i),i);
     await p.click('#compare4');
     await p.locator('#range4').evaluate(el=>{el.value='5';el.dispatchEvent(new Event('input'))});
     await p.click('#compare4');
     assert.match(await p.innerText('#diff4'),/Változás/);
     await p.fill('#ans4','-1');await p.click('#guess4 button');
     assert.match(await p.innerText('#result4'),/újra/);
     await p.fill('#ans4',String(result));await p.click('#guess4 button');
     assert.match(await p.innerText('#result4'),/Mentve/);
     assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   }
   for(const [i,[id,total,percent,decision]] of [['31','540','8','Túllépés'],['133','570','-5','Megtakarítás'],['232','800','0','Terv szerint']].entries()){
     await go('company/'+i,'[data-period="'+i+'"][aria-pressed=true]');
     await p.selectOption('#close4 select:first-of-type >> nth=0','DT-'+id);
     await p.locator('#close4 input').nth(0).fill(total);
     await p.locator('#close4 input').nth(1).fill(percent);
     await p.locator('#close4 select').last().selectOption(decision);
     await p.click('#close4 button');
     assert.match(await p.innerText('#message4'),/Mentve/);
     assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   }
   await go('evidence','#export4');
   assert.match(await p.innerText('#work4'),/15 \/ 15/);
   assert.match(await p.innerText('#work4'),/3 \/ 3/);
   assert(await p.evaluate(()=>!window.validEvidence({lab0:999})&&!window.validEvidence({case3:1})));
   const file=p.waitForEvent('download');await p.click('#export4');
   assert.equal((await file).suggestedFilename(),'skolix-munkanaplo.txt');
   assert.deepEqual(errors,[]);
   console.log(width,'OK · 3 time budgets, 15 schools, 15 simulations, 3 monthly reports, evidence export');
   await p.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
