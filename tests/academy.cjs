const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.PW_CHROMIUM||undefined});
 try{
 for(const [width,height] of [[390,844],[1280,900]]){
 const p=await b.newPage({viewport:{width,height},reducedMotion:'reduce',hasTouch:width===390});
 const errors=[],url='https://course.test/skolix/';
 p.setDefaultTimeout(4000);
 p.on('pageerror',e=>errors.push(String(e)));
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 await p.route('**/*',r=>{
   const u=r.request().url();
   if(!u.startsWith(url)){errors.push(u);return r.abort()}
   return r.fulfill({path:path.join(__dirname,'..',u.slice(url.length)||'index.html')});
 });
 async function go(hash,sel){
   await p.goto(url+'#/'+hash);
   await p.waitForSelector(sel);
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),hash);
   const small=await p.evaluate(()=>[...document.querySelectorAll("button,a,summary,input,select")].filter(e=>e.getClientRects().length&&e.getBoundingClientRect().right>0&&getComputedStyle(e).visibility==="visible"&&(e.offsetHeight<44||e.offsetWidth<44)).slice(0,5).map(e=>[e.textContent.trim().slice(0,20),e.offsetWidth,e.offsetHeight]));
   assert.deepEqual(small,[],hash+" "+JSON.stringify(small));
 }
 await go('','[id=exp]');
 assert.equal(await p.locator('#dock a').count(),5);
 await go('learn','#filter');await p.fill('#filter','memoria');
 assert(await p.locator('#results .jump').count());
 await go('atlas','#city');
 for(const btn of await p.locator('[data-path]').all()){
   await btn.click();assert(await p.locator('#city a').count());
 }
 await go('stories','main details');assert.equal(await p.locator('main details').count(),10);
 await go('labs','.labs');
 const links=await p.locator('.labs a').evaluateAll(a=>a.map(x=>x.hash.slice(2)));
 assert.equal(links.length,15);
 for(const l of links){
   await go(l,'.lab output');
   await p.waitForFunction(h=>location.hash==='#/'+h,l);
   await p.locator('.lab input,.lab select').first().dispatchEvent('input');
   assert.match(await p.innerText('.lab output'),/^(?!.*(NaN|undefined|Infinity)).+/s);
   await go('labs','.labs');
 }
 for(const [h,n] of [['quest',1],['exams',10]]){
   await go(h,'#exam .answer');
   for(let j=0;j<n;j++){
     await p.locator('#exam .answer').first().click();await p.click('#advance');
   }
   assert.match(await p.innerText('#exam'),/helyes válasz/);
 }
 const id='agent/memoria-pipeline';
 await go('l/'+id,'#zoom');await p.click('#zoom');assert.match(await p.innerText('#zoom'),/1.5/);
 await p.click('#focusmode');assert(await p.locator('#dock').evaluate(e=>e.inert));await p.keyboard.press('Escape');
 assert.equal(await p.getAttribute('#focusmode','aria-pressed'),'false');
 await p.click('#bm');await p.click('.helper summary');
 for(const button of await p.locator('[data-view]').all()){await button.click();assert(await p.innerText('#explain'))}
 await p.fill('#memo','<img src=x onerror=alert(1)>');
 const correct=await p.evaluate(()=>AK.kurzusok[0].leckek[0].q.h);
 await p.click('#quiz [data-j="'+correct+'"]');
 const read=()=>p.evaluate(()=>JSON.parse(localStorage['ai-kurzus-v1']));
 assert.equal((await read()).quiz[id].ok,1);
 await go('profile','.memo');await p.selectOption('#target','4');assert.equal(await p.evaluate(()=>localStorage['skolix-week-v1']),'4');assert.match(await p.innerText('.memo'),/<img/);
 await go('','#exp');
 const dl=p.waitForEvent('download');await p.click('#exp');
 const save=JSON.parse(fs.readFileSync(await (await dl).path(),'utf8'));
 assert(save.bm[id]);assert.equal(save.last,id);
 save.quiz[id].d=1; save.days.push('2026-99-99');save.done.constructor=1;
 await p.evaluate(()=>localStorage.removeItem('ai-kurzus-v1'));await p.reload();
 await p.setInputFiles('#impf',{name:'old.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(save))});
 await p.waitForFunction(()=>localStorage['ai-kurzus-v1']);
 const restored=await read();assert.equal(restored.last,id);assert(!Object.hasOwn(restored.done,'constructor'));assert(!restored.days.includes('2026-99-99'));
 await go('ismetles','#quiz');await p.click('#quiz [data-j="'+correct+'"]');
 assert.equal((await read()).quiz[id].ok,2);
 assert.deepEqual(errors,[]);console.log(width,'OK · navigation, atlas, 15 labs, 10 cases, challenge, exam, focus, notes, save, review');
 await p.close();
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
