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
   await go('studio/plan','#assess');
   assert.equal(await p.locator('.heat a').count(),100);
   await p.click('#assess');
   for(let j=0;j<5;j++){
     await p.locator('#probe button').first().click();
     await p.click('#probe button');
   }
   assert.match(await p.innerText('#probe'),/\/ 5/);
   await go('studio/work','[data-lab]');
   await p.addInitScript(()=>{Math.random=()=>0});
   await p.reload();
   for(const [i,value] of [180,5,5,5,10,0,50,3,100,6].entries()){
     await p.click('[data-lab="'+i+'"]');
     await p.locator('#bench button').first().click();
     await p.fill('.calc input','-1');await p.click('.calc button');
     assert.match(await p.innerText('output'),/újra/);
     await p.fill('.calc input',String(value));await p.click('.calc button');
     assert.match(await p.innerText('.calc'),/portfólióba/);
   }
   await go('studio/shelf','#portfolio');
   assert.equal(await p.locator('.caseText').count(),10);
   await go('l/muhely-1/eset-2','#player');
   await p.click('[data-a="all"]');
   await p.waitForSelector('[data-node="1"]:visible');
   await p.locator('[data-node="1"]').press('Enter');
   assert.equal(await p.locator('.steps button').nth(1).getAttribute('aria-current'),'step');
   assert.equal(await p.evaluate(()=>document.activeElement.dataset.node),'1');
   await go('profile','#exportAll');
   const [file]=await Promise.all([p.waitForEvent('download'),p.click('#exportAll')]);
   const saved=await file.path();
   await p.evaluate(()=>localStorage.removeItem('skolix-projects'));
   await p.setInputFiles('#importAll',{name:'bad.json',mimeType:'application/json',buffer:Buffer.from('{}')});
   await p.waitForSelector('#restoreMsg:not(:empty)');
   p.once('dialog',d=>d.accept());
   await p.setInputFiles('#importAll',saved);
   await p.waitForFunction(()=>localStorage.getItem('skolix-projects')!==null);
   await go('studio/shelf','#portfolio');
   assert.equal(await p.locator('.caseText').count(),10);
   assert.deepEqual(errors,[]);
   console.log(width,'OK · assessment, 10 labs, portfolio, diagram keyboard, invalid import and full restore');
   await p.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
