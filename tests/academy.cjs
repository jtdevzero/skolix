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
   return r.fulfill({path:path.join(__dirname,'..',u.slice(url.length).split('?')[0]||'index.html')});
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
 await go('riport','.report');
 for(const [month,bad,good,result] of [[0,0,1,'+8'],[1,1,3,'−5'],[2,3,0,'0']]){
   await p.click('[data-month="'+month+'"]');
   await p.click('[data-row="'+bad+'"]');
   assert.match(await p.innerText('.sheet [role=status]'),/egyszer/);
   await p.click('[data-row="'+good+'"]');
   await p.fill('#percent','123');await p.click('.entry button');assert(await p.isVisible('#percent'));
   await p.fill('#percent',result+',0%');await p.click('.entry button');
   await p.click('[data-choice="0"]');assert.match(await p.innerText('.sheet [role=status]'),/igazolják/);
   await p.reload();await p.click('[data-choice="1"]');
   const file=p.waitForEvent('download');await p.click('#downloadReport');
   const output=fs.readFileSync(await (await file).path(),'utf8');
   assert(output.includes('('+result.replace('−','-')+'%)'));
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 }
 assert.equal(await p.locator('.report a[href="#/exams/riport-ai"]').count(),1);
 await p.click('#again');assert.equal(await p.locator('[data-row]').count(),4);
 await go('l/riport-adat/kulcs','#player');
 await p.locator('.steps button').last().click();
 await go('','#exp');
 assert.equal(await p.getAttribute('.launch a:first-child','href'),'#/l/riport-adat/kulcs');
 await p.click('.launch a:first-child');
 await p.waitForSelector('.steps button');
 for(const step of await p.locator('.steps button').all())await step.click();
 await require('./pass.cjs')(p);
 await go('','#exp');
 assert.equal(await p.getAttribute('.launch a:first-child','href'),'#/l/riport-adat/dupla');
 await go('learn','#filter');await p.fill('#filter','memoria');
 assert(await p.locator('#results .jump').count());
 await go('atlas','#city');
 for(const btn of await p.locator('[data-path]').all()){
   await btn.click();assert(await p.locator('#city .town a').count());assert.equal(await p.locator('.roads path').count(),2);
 }
 await go('stories','main details');assert.equal(await p.locator('main details').count(),10);
 assert.equal(await p.locator('.decision').count(),10);
 for(const box of await p.locator('.decision').all()){
   const outcomes=[];
   for(const b of await box.locator('button').all()){
     await b.evaluate(el=>el.click());outcomes.push(await box.locator('[role=status]').innerText());
     if(await box.locator('.orderTask').count()){
       for(const n of [2,0,1,2])await box.locator('[data-order="'+n+'"]').evaluate(el=>el.click());
       assert.equal(await box.locator('li').count(),3);
     }
   }
   assert.equal(outcomes.filter(t=>t.startsWith('Jó döntés')).length,1);
   assert.equal(outcomes.filter(t=>t.startsWith('Következmény')).length,1);
 }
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
 assert.deepEqual(await p.locator('#subject option').evaluateAll(options=>options.map(o=>o.value)),
   await p.evaluate(()=>['',...AK.kurzusok.map(k=>k.id)]));
 await p.selectOption('#subject','dunatel');
 await p.waitForFunction(()=>document.querySelector('#exam h2').textContent.includes('/ 12'));
 for(let i=0;i<12;i++){
   await p.click('#exam [data-j="'+(i===0?1:0)+'"]');await p.click('#advance');
 }
 assert.match(await p.innerText('#exam'),/11 \/ 12/);
 await p.click('#retry');await p.click('#exam [data-j="0"]');await p.click('#advance');
 assert.match(await p.innerText('#exam'),/1 \/ 1/);assert.equal(await p.locator('#print').count(),0);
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
 const noteDownload=p.waitForEvent('download');await p.click('#notesOut');
 const file=JSON.parse(fs.readFileSync(await (await noteDownload).path(),'utf8'));
 assert.equal(file.notes[id],'<img src=x onerror=alert(1)>');
 file.notes[id]='másik';file.notes['dunatel/hivas']='Próba';file.notes['x/y']='ismeretlen';
 await p.setInputFiles('#noteFile',{name:'notes.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(file))});
 await p.waitForFunction(()=>document.querySelectorAll('.memo').length===2);
 assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage['skolix-notes-v1'])),{[id]:'<img src=x onerror=alert(1)>','dunatel/hivas':'Próba'});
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
 assert.deepEqual(errors,[]);console.log(width,'OK · 3 reports, resume, navigation, atlas, 15 labs, 20 decisions, challenge, course exam and retry, focus, notes, save, review');
 await p.close();
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
