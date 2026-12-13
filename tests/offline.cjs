const http=require('node:http'),path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict');
const server=http.createServer((req,res)=>{
 const file=req.url==='/skolix/'?'index.html':req.url.slice(8).split('?')[0];
 if(!req.url.startsWith('/skolix/')||!/^([\w-]+\/)?[\w-]+\.\w+$/.test(file)){res.writeHead(404).end();return}
 fs.readFile(path.join(__dirname,'..',file),(err,data)=>{
 if(err){res.writeHead(404).end();return}
 res.setHeader('content-type',({js:'application/javascript',css:'text/css',html:'text/html',svg:'image/svg+xml',webmanifest:'application/manifest+json'})[file.split('.').pop()]||'application/octet-stream');res.end(data)
 });
});
server.listen(0,'127.0.0.1',async()=>{
 let browser;
 try{
 browser=await require('playwright').chromium.launch({executablePath:process.env.PW_CHROMIUM||undefined});
 const p=await browser.newPage();p.setDefaultTimeout(12000);
 await p.goto('http://127.0.0.1:'+server.address().port+'/skolix/#/profile');
 await p.click('#offline');await p.waitForFunction(()=>document.querySelector('#network').textContent.includes('elérhető'));
 await p.context().setOffline(true);await p.reload();
 await p.evaluate(()=>location.hash='/l/ai-teszt/minta');await p.waitForSelector('#jump45');await require('./pass.cjs')(p);
 await p.evaluate(()=>location.hash='/models/2');await p.waitForSelector('#range4');await p.evaluate(()=>location.hash='/company');await p.waitForSelector('#close4');await p.evaluate(()=>location.hash='/profile');
 await p.waitForSelector('#offline');await p.evaluate(()=>location.hash='/l/dunatel/hivas');
 await p.waitForSelector('#player');assert.equal(await p.evaluate(()=>AK.kurzusok.length),120);
 await p.evaluate(()=>location.hash='/riport');await p.click('[data-row="1"]');await p.waitForSelector('#percent');
 await p.evaluate(()=>location.hash='/play');await p.waitForSelector('#result progress');
 await p.evaluate(()=>location.hash='/mentor');await p.fill('#topic','RAG');await p.click('#ask button');await p.waitForSelector('#found a');
 await p.evaluate(()=>location.hash='/profile');await p.click('#offline');
 await p.waitForFunction(()=>document.querySelector('#network').textContent.includes('törölve'));
 assert.equal(await p.evaluate(()=>JSON.parse(localStorage['ai-kurzus-v1']).last),'dunatel/hivas');
 console.log('Offline reload, lesson, classifier, mentor and cache removal OK');
 }catch(e){console.error(e);process.exitCode=1}finally{await browser?.close();server.close()}
});
