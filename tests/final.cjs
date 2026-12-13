const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const {chromium,webkit}=require('playwright');
const root=path.resolve(__dirname,'..');
const base='https://course.test/skolix/';
async function run(engine,width){
 const browser=await engine.launch();
 try{
   const errors=[];
   const p=await browser.newPage({viewport:{width,height:width===390?844:900},hasTouch:width===390,reducedMotion:'reduce'});
   p.setDefaultTimeout(9000);
   p.on('pageerror',e=>errors.push(String(e)));
   p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
   await p.route('**/*',r=>{
     const u=r.request().url();
     if(!u.startsWith(base)){errors.push(u);return r.abort()}
     const file=path.resolve(root,u.slice(base.length).split('?')[0]||'index.html');
     if(!file.startsWith(root+path.sep))return r.abort();
     return r.fulfill({path:file});
   });
   const go=async(hash,sel)=>{
     await p.goto(base+'#/'+hash);
     await p.waitForSelector(sel);
     assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),hash);
   };
   await go('learn','#moreResults');
   assert.equal(await p.locator('.course45').count(),18);
   await p.click('#moreResults');
   assert.equal(await p.locator('.course45').count(),36);
   await p.fill('#filter','szamla');
   assert(await p.locator('.course45').count());
   await go('l/ai-teszt/minta','#jump45');
   await p.click('.source45 summary');
   assert.match(await p.innerText('.source45 code'),/^https:/);
   await p.click('#jump45');
   const answers=await p.evaluate(()=>{
     const k=AK.kurzusok.find(k=>k.id==='ai-teszt'),l=k.leckek.find(l=>l.id==='minta');
     return Mastery.questions(k,l).map(q=>q.h);
   });
   for(const [j,h] of answers.entries()){
     if(j)await p.click('#quiz .next45');
     await p.click('#quiz [data-j="'+(j===1?1:h)+'"]');
   }
   assert.match(await p.innerText('#quiz .why'),/2 \/ 3/);
   assert.equal(await p.evaluate(()=>Mastery.pending()['ai-teszt/minta']),2);
   await go('javitas','#exam .answer');
   await p.click('#exam [data-j="0"]');await p.click('#advance');
   assert.equal(await p.evaluate(()=>Object.keys(Mastery.pending()).length),0);
   await go('l/ai-teszt/minta','#jump45');
   await require('./pass.cjs')(p);
   assert(await p.evaluate(()=>JSON.parse(localStorage['ai-kurzus-v1']).done['ai-teszt/minta']));
   await go('exams/dontes-prompt','#exam .answer');
   for(let j=0;j<6;j++){
     const idx=await p.evaluate(()=>{
       const k=AK.kurzusok.find(k=>k.id==='dontes-prompt');
       return k.leckek.find(l=>l.q.k===document.querySelector('#exam p').textContent).q.h;
     });
     await p.click('#exam [data-j="'+idx+'"]');await p.click('#advance');
   }
   await p.waitForSelector('#save45');
   if(engine===chromium){
     const downloading=p.waitForEvent('download');await p.click('#save45');
     const html=fs.readFileSync(await (await downloading).path(),'utf8');
     assert(html.includes('6 / 6')&&!html.includes('<script'));
   }
   const metrics=await p.evaluate(()=>({navigationMs:Math.round(performance.getEntriesByType('navigation')[0]?.duration||0),nodes:document.querySelectorAll('*').length}));
   await go('muhely','#find5');
   const solved=[1,0,2,1,0,2,1,0,2,1];
   assert.equal(await p.locator('.case5').count(),solved.length);
   for(const [i,index] of solved.entries()){
     const box=p.locator('.case5').nth(i);
     await box.locator('..').locator('summary').click();
     await box.locator('button').nth((index+1)%3).click();
     assert.match(await box.innerText('output'),/Gondold/);
     await box.locator('button').nth(index).click();
     assert.match(await box.innerText('output'),/Helyes/);
     assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   }
   await p.fill('#find5','szamla');
   assert(await p.locator('#results5 a').count()>0);
   await go('muhely/ai-teszt/minta','#terms5 button');
   await p.click('#terms5 button:first-child');
   await go('l/ai-teszt/minta','#zoom');
   await p.click('#aa5');
   await p.selectOption('#type5','reader');
   await p.selectOption('#size5','22');
   await p.click('#reading5 button');
   await p.reload();
   await p.waitForSelector('#zoom');
   assert.equal(await p.locator('.cap .tx').evaluate(n=>getComputedStyle(n).fontSize),'22px');
   await p.click('#zoom');
   await p.click('.compare5 summary');
   await p.waitForSelector('.compare5 section');
   assert.equal(await p.locator('.compare5 section').count(),2);
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await p.click('#clip5');
   assert.match(await p.inputValue('#memo'),/jelenet/);
   await go('vallalat','#job5');
   const qty=await p.locator('.panel5 tbody td:nth-child(2)').first().evaluate(n=>Number(n.textContent));
   for(const v of ['DT-72',String((qty+12)*25),String(Math.round(12000/qty)/10),'']){
     if(v)await p.fill('#job5 input',v);
     else for(const n of [1,2])await p.check('#job5 input[value="'+n+'"]');
     await p.click('#job5 button');
     assert.match(await p.innerText('#job5 output'),/^Helyes/);
     await p.click('#job5 button');
   }
   assert.match(await p.innerText('#job5'),/4 lezárt/);
   console.log(engine.name(),width,'OK · olvasás, nagyítás, összevetés, keresés, heti projekt');
   if(engine===chromium){
     const session=await p.context().newCDPSession(p);
     const {usedSize}=await session.send('Runtime.getHeapUsage');
     metrics.heapMiB=Math.round(usedSize/1048576);
     await session.detach();
   }
   assert.deepEqual(errors,[]);
   console.log(engine.name(),width,'OK · keresés, hibajavítás, 3/3, vizsga, igazolás',metrics);
 }finally{await browser.close()}
}
(async()=>{for(const width of [390,1280])await run(chromium,width);await run(webkit,390)})().catch(e=>{console.error(e);process.exitCode=1});
