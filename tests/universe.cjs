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
   await go('','.today');
   await p.click('.today [data-ward="2"]');
   await p.waitForSelector('#ward h2');
   assert.equal(await p.innerText('#ward h2'),'Adatváros');
   await go('l/ai-teszt/minta','.trace34');
   const done=()=>p.evaluate(()=>!!JSON.parse(localStorage.getItem('ai-kurzus-v1')).done['ai-teszt/minta']);
   await p.click('.steps button:last-child');
   assert.equal(await done(),false);
   await p.click('.trace34 summary');
   await p.click('.trace34 [data-pick="0"]');
   assert(await p.isHidden('.trace34 .advance'));
   await p.click('.trace34 [data-pick="1"]');
   await p.click('.trace34 .advance');
   await p.click('.trace34 .replay');
   assert.equal(await p.innerText('.steps [aria-current=step]'),'3');
   for(const step of await p.locator('.steps button').all())await step.click();
   assert.equal(await done(),false);
   await require("./pass.cjs")(p);
   assert(await done());
   await go('world','#zoom3');
   await p.click('#zoom3');assert.equal(await p.getAttribute('#zoom3','aria-pressed'),'true');
   for(let i=0;i<10;i++){
     await p.click('[data-area="'+i+'"]');
     assert.equal(await p.locator('#ward .route3').count(),[3,3,3,3,3,4,3,4,3,3][i]);
     assert.equal(await p.locator('.city401 [data-ward]').count(),10);
     assert(await p.evaluate(()=>[...document.querySelectorAll('.city401 button')].every(b=>b.offsetWidth>=44&&b.offsetHeight>=44)));
     assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   }
   const roles=await p.evaluate(()=>AK.karrier.map(r=>r.id));
   for(const role of roles){
     await go('project/'+role,'#solution');
     await p.waitForFunction(role=>document.querySelector('.eyebrow').textContent.startsWith(AK.karrier.find(r=>r.id===role).cim),role);
     await p.fill('#solution','<img src=x> '+role);
     await p.click('.forge summary');
     await p.locator('.judge input').first().check();
   }
   await p.reload();await p.waitForSelector('#solution');
   assert.equal(await p.inputValue('#solution'),'<img src=x> quality');
   assert.equal(await p.locator('.forge img').count(),0);
   assert(await p.locator('.judge input').first().isChecked());
   await go('medals','.medals');assert.equal(await p.locator('.medals a').count(),120);
   await go('forge/sql','#code3');
   assert.match(await p.innerText('#result3'),/200/);
   await p.fill('#code3','SELECT COUNT(*) FROM forgalom WHERE osszeg >= 100');await p.click('#run3');
   assert.match(await p.innerText('#result3'),/· 2/);
   await p.fill('#code3','<img src=x>');await p.click('#run3');assert.match(await p.innerText('#result3'),/támogatott/);
   await go('forge/python','#code3');await p.waitForFunction(()=>document.querySelector('#code3').value.startsWith('sum'));
   assert.match(await p.innerText('#result3'),/340/);
   await go('forge/sheet','#expr');assert.match(await p.innerText('#result3'),/420/);
   await p.fill('#expr','=B3-A3');assert.match(await p.innerText('#result3'),/30/);
   await p.fill('#A3','0');await p.fill('#expr','=B3/A3');assert.match(await p.innerText('#result3'),/Nullával/);
   await go('forge/dashboard','#measure');await p.selectOption('#measure',{index:2});
   assert.equal(await p.locator('.negative').count(),1);
   await go('forge/neuron','#train3');
   for(let j=0;j<10;j++)await p.click('#train3');
   assert.match(await p.innerText('#result3'),/4\/4/);
   for(const [id,n] of [['agent',6],['flow',5]]){
     await go('forge/'+id,'#test3');
     await p.waitForFunction(n=>document.querySelectorAll('[data-piece]').length===n,n);
     await p.click('#test3');assert.match(await p.innerText('#result3'),/Megállt/);
     for(let i=0;i<n;i++)await p.click('[data-piece="'+i+'"]');
     await p.click('#test3');assert.doesNotMatch(await p.innerText('#result3'),/Megállt/);
   }
   await go('forge/sap','#arrived3');await p.fill('#arrived3','50');assert.match(await p.innerText('#result3'),/Egyező/);
   await go('l/ai-teszt/minta','.lens');
   await p.click('.lens > summary');
   for(let i=0;i<10;i++){
     await p.selectOption('#lensType',{index:i});
     assert(await p.locator('#lensBody > *').count());
     assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   }
   assert.equal(await p.locator('.recall details').count(),5);
   await p.locator('#lensBody button').first().click();
   assert.deepEqual(errors,[]);
   console.log(width,'OK · 10 districts, 12 projects, 120 badges, 8 tools, 10 diagram views, recall');
   await p.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
