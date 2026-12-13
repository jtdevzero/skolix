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
   const click=selector=>p.locator(selector).first().click();
   async function layout(){
     assert.deepEqual(await p.evaluate(()=>{
       const small=[...document.querySelectorAll('main a,main button,main input,main select')].filter(el=>el.offsetWidth&&(el.offsetWidth<44||el.offsetHeight<44)).map(el=>el.outerHTML.slice(0,100));
       return document.documentElement.scrollWidth>innerWidth?['overflow']:small;
     }),[],p.url());
   }
   async function go(hash,sel){
     await p.goto(url+'#/'+hash);await p.waitForSelector(sel);await layout();
   }
   await go('atlas','.districtMap');
   assert.equal(await p.locator('.districtLink').count(),6);
   assert.equal(await p.locator('.courier').evaluate(e=>getComputedStyle(e).animationName),'none');
   for(const role of ['mernok','kontroller','elemzo','tanacsado','tervezo','python','bi','adatmernok-pro','telco-pro','mobile','product','quality']){
     const district={python:0,bi:2,'adatmernok-pro':2,'telco-pro':3,mobile:3,product:1,quality:0};
     if(Object.hasOwn(district,role)){
       await click('a.portal');
       await click('[data-area="'+district[role]+'"]');
       await click('.route3[href="#/career/'+role+'"]');
     }else await click('.districtLink[href="#/career/'+role+'"]');
     await p.waitForSelector('.rolecard a[href="#/boss/'+role+'"]');
     await layout();await click('#pickRole');
     await click('.rolecard a[href="#/boss/'+role+'"]');
     await p.waitForSelector('#mission');await layout();
     for(let i=0;i<3;i++){
       await click('[data-option="2"]');assert(await p.isHidden('#continueMission'));
       await click('[data-option="1"]');await click('#continueMission');
     }
     assert.match(await p.innerText('#mission'),/3 javítás/);
     await go('atlas','.districtMap');
   }
   await go('','.hero .city3');
   assert.match(await p.innerText('.hero'),/AI-minőségbiztosító/i);
   await go('mentor','#topic');await p.fill('#topic','RAG');await click('#ask button');
   assert(await p.locator('#found a').count());
   await p.fill('#topic','xxxxxzzzz');await click('#ask button');assert.match(await p.innerText('#found'),/Nincs találat/);
   await go('builder','#chain');await click('#runFlow');assert.match(await p.innerText('#trace'),/Megállt/);
   await click('[data-insert="2"]');
   await click('[aria-label="Fel · Ellenőrzés"]');await click('[aria-label="Fel · Ellenőrzés"]');
   for(const [ticket,result] of [['DT-41',/540 eFt/],['DT-52',/0 eFt/],['DT-99',/Nincs ilyen/]]){
     await p.selectOption('#ticket',ticket);await click('#runFlow');assert.match(await p.innerText('#trace'),result);await layout();
   }
   await click('#clearFlow');assert.equal(await p.locator('.module').count(),0);
   await go('play','#example');await p.fill('#example','Szikra');assert.match(await p.innerText('#result'),/Nincs ismert/);
   await click('[data-train="1"]');assert(Number(await p.locator('#result progress').last().getAttribute('value'))>.5);
   await click('[data-mode="1"]');await p.fill('#example','<img src=x>');assert.equal(await p.locator('#result img').count(),0);
   await click('[data-mode="2"]');await click('#remember');assert.match(await p.innerText('#result'),/Rövid/);
   await click('#forget');assert.doesNotMatch(await p.innerText('#result'),/Rövid/);
   await click('[data-mode="3"]');assert(await p.locator('#result a').count());
   await click('[data-mode="4"]');
   for(const [i,re] of [[0,/megtagadva/],[1,/vár/],[2,/Engedélyezett/]]){
     await p.locator('.switch input').nth(i).check();assert.match(await p.innerText('#result'),re);
   }
   await layout();assert.deepEqual(errors,[]);
   console.log(width,'OK · 12 careers, 36 decisions, 3 agent cases, 5 experiments, mentor');
   await p.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
