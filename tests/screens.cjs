// Csak a tesztböngésző üres helyi profilját használjuk.
const path=require('node:path');
const fs=require('node:fs');
const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.PW_CHROMIUM||undefined});
 const root=path.resolve(__dirname,'..');
 const folder=path.join(root,'screens');
 fs.mkdirSync(folder,{recursive:true});
 try{
 for(const [width,height] of [[390,844],[1280,900]]){
   for(const [version,dir] of [['4.5',path.join(root,'previous')],['5.0',root]]){
     const u='https://course.test/';
     const p=await b.newPage({viewport:{width,height},reducedMotion:'reduce'});
     const errors=[];p.on('pageerror',e=>errors.push(String(e)));
     p.setDefaultTimeout(7000);
     await p.route('**/*',r=>{
       const req=new URL(r.request().url()),file=path.resolve(dir,'.'+(req.pathname==='/'?'/index.html':req.pathname));
       if(req.origin+'/'!==u||!file.startsWith(dir+path.sep))return r.abort();
       return r.fulfill({path:file});
     });
     const pages=[['','h1'],['learn','#filter'],['atlas','.citymap'],['profile','#target'],['l/ai-teszt/minta','#player']];
     pages.push(['world','.city3'],['project/kontroller','#solution'],['forge/dashboard','#bars'],['forge/neuron','#train3'],['medals','.medals'],['studio/plan','#assess'],['studio/work','[data-lab]'],['studio/shelf','.guide']);
     if(version==='5.0')pages.push(['world/7','#ward'],['l/dontes-szamla/eset-2','#player']);
     if(version==='5.0')pages.push(['muhely','#find5'],['vallalat','#job5'],['muhely/ai-teszt/minta','#terms5']);
     pages.push(['orbit','#schools4'],['models/2','#range4'],['company','#close4'],['evidence','#export4']);
     for(const [hash,sel] of pages){
       await p.goto(u+'#/'+hash);
       await p.waitForSelector(sel);
       if(hash==="profile")await p.waitForSelector("#pickAll");
       if(errors.length)throw Error(errors.join(" "));
       await p.evaluate(()=>document.fonts.ready);
       if(version==='5.0'&&hash==='muhely'){
         const box=p.locator('.case5').first();
         await box.locator('..').locator('summary').click();
         await box.locator('button').nth(1).click();
         await box.evaluate(el=>el.scrollIntoView({block:'center'}));
         await p.screenshot({path:path.join(folder,'dontes-'+width+'.png')});
         await p.evaluate(()=>window.scrollTo(0,0));
       }
       if(version==='5.0'&&!hash){
         await p.click('#aa5');
         await p.screenshot({path:path.join(folder,'olvasas-'+width+'.png')});
         await p.keyboard.press('Escape');
       }
       if(version==='5.0'&&!hash){
         const card=p.locator('.case4');
         if(await card.evaluate(el=>el.querySelector('span').clientWidth<160))throw Error('Keskeny küldetéskártya');
         await card.evaluate(el=>el.scrollIntoView({block:'center'}));
         await p.screenshot({path:path.join(folder,'mission-'+width+'.png')});
         await p.evaluate(()=>window.scrollTo(0,0));
       }
       if(hash.startsWith('l/')){
         if(hash.includes('dontes-'))await p.click('.steps button:nth-child(2)');
         await p.click('[data-a="all"]');
         await p.locator('#player').evaluate(el=>el.scrollIntoView({block:'center'}));
       }
       if(version==='5.0'&&hash==='learn'){
         await p.locator('#results').evaluate(el=>el.scrollIntoView({block:'start'}));
       }
       if(version==='5.0'&&hash==='l/ai-teszt/minta'){
         await p.locator('#quiz').evaluate(el=>el.scrollIntoView({block:'center'}));
         await p.screenshot({path:path.join(folder,'quiz-'+width+'.png')});
         await p.locator('#player').evaluate(el=>el.scrollIntoView({block:'center'}));
       }
       if(hash==='atlas')await p.locator('.citymap').evaluate(el=>el.scrollIntoView({block:'center'}));
       if(hash==='forge/dashboard')await p.locator('#bars').evaluate(el=>el.scrollIntoView({block:'center'}));
       if(version==='5.0'&&hash==='l/ai-teszt/minta'){
         await p.click('.trace34 summary');
         await p.waitForSelector('[data-pick]');
         await p.locator('.trace34').evaluate(el=>el.scrollIntoView({block:'center'}));
         await p.screenshot({path:path.join(folder,'trace-'+width+'.png')});
         await p.locator('#player').evaluate(el=>el.scrollIntoView({block:'center'}));
       }
       await p.screenshot({path:path.join(folder,(hash.startsWith('muhely/')?'kapcsolat':hash.split('/').pop()||'home')+'-'+width+'-'+version+'.png')});
     }
     await p.close();
   }
 }
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
