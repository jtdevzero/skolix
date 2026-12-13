// A szövegből olvasott számokból újraszámoljuk a válaszokat, a lecke
// számítási függvényétől függetlenül. A 13 sor sorrendje a műhelyeké.
const strict=require('node:assert/strict');
function solve(text){
 const numbers=text.split(' · ').at(-1).match(/\d+/g).map(Number);
 const [a,b,c,d]=numbers;
 if(text.includes('A mintában a helyes pozitív')){
   const actual=a+c, alerts=a+b, mistakes=b+c;
   return [alerts+c+d,alerts,actual,c+d,b+d,a+d,mistakes,Math.round(a*100/alerts),Math.round(a*100/actual),b*2+c*5,mistakes+2-3,alerts+10,c-2,16-6];
 }
 if(text.includes('A bemenet ')){
   const batches=Math.floor((a+b-1)/b),pairs=Math.ceil(batches/2);
   return [Math.floor(a/b),a-(batches-1)*b,batches,batches*b-a,batches*c,pairs*c,a-d,a+d,d-2,batches*4,Math.ceil(a/20),a-3*b,(batches-pairs)*c,Math.ceil(batches/(9/c))];
 }
 if(text.includes('A bal táblában')){
   const single=a-b-c,inner=single+2*c,left=inner+b;
   return [single,single+c,c*2,inner,left,left-inner,a,(left-a)*5,single+c,a-single,b-2,inner-(a-b),a-single+5,(left-a)*25];
 }
 strict(text.includes('Terv: '),text);
 const plan=a*b,actual=c*d,mid=c*b,other=a*d;
 return [plan,actual,actual-plan,mid,mid-plan,actual-mid,(actual-mid)-(other-plan),other-plan,actual-other,Math.floor(plan/d),actual-c,d*3,actual*2+plan,actual-(c*(d-2)+70)];
}
let checks=0;
for(const k of AK.kurzusok.filter(k=>k.id.startsWith('muhely-'))){
 for(const [index,l] of k.leckek.entries()){
   for(const [j,q] of Mastery.questions(k,l).entries()){
     if(!index&&!j)continue;
     const row=j?(index+3*(j-1))%13:index===k.leckek.length-1?13:index-1;
     strict.equal(Number(q.v[q.h]),solve(q.k)[row],q.k);
     checks++;
   }
 }
}
strict.equal(checks,1670);
console.log('Újraszámolt számszerű megoldások',checks);
