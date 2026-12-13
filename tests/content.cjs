const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname,'..');
const html = fs.readFileSync(path.join(root,'index.html'),'utf8');
global.window = global;
global.AK = {kurzusok:[],add(k){
  const found=this.kurzusok.find(c=>c.id===k.id);
  if(found) found.leckek.push(...k.leckek); else this.kurzusok.push(k);
}};
for(const [,file] of html.matchAll(/<script src="(kurzusok\/[^"]+)"/g)) require(path.join(root,file.split('?')[0]));
const ids = new Set(), courses=new Set();
const questions=new Set();
let scenes=0, moves=0;
for (const k of AK.kurzusok) {
  assert(/^[a-z0-9-]+$/.test(k.id)&&!courses.has(k.id)&&k.leckek.length);
  courses.add(k.id);
  for(const l of k.leckek){
    const id=k.id+'/'+l.id;
    assert(/^[a-z0-9-]+$/.test(l.id)&&!ids.has(id),id);
    ids.add(id);
    assert(l.cim&&l.o&&l.s.length&&l.r.length&&l.q.m&&l.q.v[l.q.h]&&l.q.k,id);
    assert.equal(new Set(l.q.v).size,l.q.v.length,id);
    assert(!questions.has(l.q.k),l.q.k);questions.add(l.q.k);
    assert(['hub','flow','split','cycle','layers'].includes(l.mod)||Object.hasOwn(AK.dontesModok,l.mod),id);
    const nodes=new Set(l.n.map(n=>n[0]));
    assert.equal(nodes.size,l.n.length,id);
    for(const node of nodes)assert(l.s.some(s=>s.on?.includes(node)||s.go?.some(([a,b])=>a===node||b===node)),id+" / "+node);
    for(const [a,b] of l.e||[])assert(nodes.has(a)&&nodes.has(b),id);
    for(const s of l.s){
      scenes++;
      assert(s.t&&s.c,id);
      for(const x of s.on||[])assert(nodes.has(x),id);
      for(const [a,b,v] of s.go||[]){assert(nodes.has(a)&&nodes.has(b)&&v,id);moves++}
    }
  }
}
for(const u of AK.utak) for(const id of u.k) assert(courses.has(id),id);
assert(ids.size>=1200&&courses.size>=120);
console.log({courses:courses.size,lessons:ids.size,scenes,moves});
const lessons=AK.kurzusok.flatMap(k=>k.leckek);
assert.equal(new Set(lessons.map(l=>l.cim)).size,lessons.length);
assert.equal(new Set(lessons.map(l=>l.mod)).size,15);
for(const [mode,[,places]] of Object.entries(AK.dontesModok)){
  assert(lessons.some(l=>l.mod===mode));
  for(const [i,[row,col]] of places.entries()){
    assert(!places.slice(i+1).some(([r,c])=>r===row&&(!col||!c||col===c)),mode);
  }
}
require('../assets/mastery.js');
const bank=new Set();
for(const k of AK.kurzusok)for(const l of k.leckek){
  const qs=Mastery.questions(k,l);
  assert.equal(qs.length,3);
  assert.equal(qs[0],l.q);
  for(const q of qs){
    assert(q.m&&q.k&&!bank.has(q.k)&&q.v[q.h],l.cim);
    assert(q.v.length>=2&&new Set(q.v).size===q.v.length&&q.v.every(Boolean));
    assert.deepEqual(Mastery.shuffled(q).sort(),q.v.map((_,j)=>j));
    bank.add(q.k);
  }
}
console.log('Egyedi kérdésszövegek',bank.size);
require('../assets/guide.js');
const sources=new Set();
for(const k of AK.kurzusok)for(const l of k.leckek){
 const row=Guide45.topic(k,l);
 assert(row&&row.length===6,k.id);
 const html=Guide45.extra(k,l,String);
 assert(html.includes('<code>https://')&&!html.includes('href="https://'),k.id);
 sources.add(row[1]);
}
console.log('Témaszintű hivatkozások',sources.size);
require('./numeric.cjs');
