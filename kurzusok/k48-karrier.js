/* Döntési minileckék. Minden sor egy önálló eset, megoldás, tévút és magyarázat. */
(()=>{
 function course(id,cim,szin,leiras,route,body){
   const courseId=id;
   const [a,b,c]=route.split('/');
   const leckek=body.trim().split('\n').map(line=>{
     const [id,cim,o,k,yes,no,m]=line.split('|');
     if(!m)throw Error('Hiányos eset: '+id);
     const cycle=['agent-terv','forecast','uzem','termek'].includes(courseId);
     const layers=['tudasbazis','sap-beszerzes','ai-iroda'].includes(courseId);
     const mod=cycle?'cycle':layers?'layers':'split';
     const n=[['a',a,'','u'],['b',b,'','t'],['c',c,'','s']];
     const e=[['a','b'],['b','c']];
     const s=[{c:a,t:o,on:['a']},{c:b,t:k,on:['a','b'],go:[['a','b',cim]]}];
     if(mod==='split'){
       n.splice(2,0,['d','Tévút','','a']);
       e.push(['a','d']);
       s.push({c:'Csábító tévút',t:no+'. Mi maradna így ellenőrizetlen?',on:['a','d'],go:[['a','d','tévút']]});
     }
     s.push({c:c,t:yes+'.',on:['b','c'],go:[['b','c','döntés']]});
     if(cycle)e.push(['c','a']);
     s.push(cycle?{c:'Visszacsatolás',t:m,on:['c','a'],go:[['c','a','tanulság']]}:{c:'Indoklás',t:m,on:['c']});
     return {id,cim,o,mod,n,e,s,r:[yes+'.',m],q:{k,v:[yes,no],h:0,m}};
   });
   AK.add({id,cim,szin,leiras,leckek});
 }
 course('ai-teszt','AI-válaszok értékelése','sapphire','Mérd meg, mit javít egy új modell az ügyfélszolgálaton.','Kérdések/Teszt/Eredmény',`
minta|Mintavétel|Ezer jegyből kilencszáz számlázási, száz műszaki.|Hogyan látszik külön a ritkább műszaki téma?|Témánként is mérem az eredményt|Csak az összesített arányt közlöm|A számlázási többség elfedheti, hogy a modell minden műszaki kérdésnél hibázik.
etalon|Etalon|Két szakértő eltérően értelmezi a részleges visszatérítést.|Mi előzze meg az automatikus pontozást?|Egyeztetett szabály és példatár|Az első szakértő válaszának másolása|A vitás esetek tisztázása nélkül a teszt a bírálók eltérését is méri.
vak|Vak bírálat|A bírálók kedvelik az egyik modellt, és látják a nevét.|Mivel csökkenthető a márkanév hatása?|Névtelen, véletlen sorrendű párokkal|Mindig az ismert modell kerül előre|A név elrejtése a márkahatást, a sorrendváltás a pozícióhatást mérsékli.
szivargas|Szivárgás|A mintaválaszok bekerültek a betanítási példák közé.|Mivel mérnéd az új esetek megoldását?|Félretett, különálló példákkal|A bemutatott minták újrapontozásával|Az ismert megoldások visszaadása túlbecsülheti az általánosítást.
pontossag|Találati arány|A bot 20 jegyet jelöl sürgősnek, közülük 15 valóban az.|Mekkora a sürgős jelzések precizitása?|75%|25%|A helyes jelzések száma osztva az összes jelzéssel 15 per 20.
fedes|Felismerés|Harminc valóban sürgős jegyből a rendszer tizenötöt talál meg.|Mekkora a sürgős jegyek visszahívási aránya?|50%|100%|A nevező az összes valóban sürgős jegy. A másik tizenöt kimaradt.
tartozkodas|Bizonytalanság|Tíz ügyből kettőre nincs adat, nyolcra jó választ ad a bot.|Mit közölj a nyolc helyes válasz mellett?|A 80%-os válaszadási arányt|Csak a megválaszolt esetek 100%-át|A lefedettség nélkül a ritkán válaszoló megoldás hibátlannak tűnhet.
suly|Hibasúly|Egy elírás és egy rossz ügyfélnek címzett összesítés egy-egy hibapontot ér.|Mi segít elkülöníteni a súlyos eseteket?|Külön kritikus hibakategória|Az összes hiba egyszerű átlaga|Azonos darabszám mellett eltérő lehet a következmény. A kritikus hibát önállóan is követni kell.
ismetles|Ingadozás|Ugyanaz a kérdés öt futásban háromféle választ kapott.|Hogyan vizsgálnád a stabilitást?|Ismételt futások azonos feltételekkel|Csak a legjobb válasz kiválasztása|A futások közti szóródásból látszik, mennyire megismételhető a válasz.
kapu|Kiadási kapu|A frissítés javítja a stílust, de elront két korábban jó összeget.|Mi kerüljön a következő próbába?|Mindkét hibás eset állandó tesztként|Csak az új stíluspéldák|A korábban működő esetek újbóli vizsgálata láthatóvá teszi a visszaesést.`);
 course('agent-terv','Agentek munkafolyamatai','emerald','Tervezz ellenőrizhető lépéseket egy ügyintéző segédnek.','Kérés/Agent/Művelet',`
cel|Készfeltétel|A kérés annyi, hogy rendezd a jegyeket.|Melyik cél teljesülése mérhető?|Minden nyitott jegy kapjon témát|Legyen jobb a jegykezelés|Az első célhoz megszámolhatók a téma nélkül maradt nyitott jegyek.
terv|Függőség|Egy kivonatot előbb be kell olvasni, majd összesíteni.|Mit kell megvárnia az összesítőnek?|Az ellenőrzött beolvasást|Csak az indítás időpontját|A második lépés bemenete az első sikeres eredménye.
parhuzam|Párhuzam|Két egymástól független lekérdezés három és öt másodpercig fut.|Ideális párhuzamos futásban mikor készül el mindkettő?|Öt másodperc után|Három másodperc után|A közös eredmény a lassabbik feladat befejezésére vár.
eszkoz|Eszközleírás|A kereső ügyfélkódot vár, de az agent neveket ad át.|Mivel tisztázod a bemenetet?|Kötelező kódmező és formátumpélda|Hosszabb üdvözlőszöveg|A pontos bemeneti leírás mellett a fogadó oldal is ellenőrizze a kódot.
hiany|Hiányzó adat|Két ügyfél azonos néven szerepel a mintában.|Mit tegyen az agent kiválasztás előtt?|Kérjen egyértelmű azonosítót|Válassza az első sort|A lista sorrendje nem bizonyítja, hogy melyik rekordra gondolt a kérdező.
keret|Lépéskeret|Az agent hatadszor keresi ugyanazt a hiányzó iratot.|Mi akadályozza meg a végtelen keresést?|Lépéshatár és elakadásjelzés|A keresés változatlan ismétlése|A lépésszámkorlát végesre szabja a futást. A jelzésből kiderül, mi hiányzik.
hiba|Részleges hiba|Három adattárból kettő válaszolt.|Milyen eredményt jelenítsen meg az agent?|Részösszeg a hiányzó forrás nevével|Végösszeg nullának vett harmadik forrással|A válasz hiánya nem igazolja a nulla forgalmat.
jovahagyas|Jóváhagyás|A segéd levéltervezetet készít, de küldésre nincs felhatalmazása.|Hol ér véget az önálló feladat?|A tervezet bemutatásánál|A levél elküldésénél|A szöveg előkészítése és a külső művelet külön döntés.
allapot|Folytatás|Az ötödik lépés előtt megszakad az import.|Mi segíti a pontos folytatást?|A lezárt lépések és a bemeneti verzió mentése|Az utolsó képernyő színe|Az állapotból látszik, melyik forráson mi készült már el.
nyom|Futási napló|A tegnapi összesítés eltér a maitól.|Mivel kezded a két futás összevetését?|Forrásverzió, lépések és eredménykódok|Csak a kész mondat hosszával|A naplóban az első eltérő lépés szűkíti a vizsgálatot.`);
 course('tudasbazis','Kereshető tudásbázis','burgundy','Találd meg a díjcsomaghoz tartozó helyes dokumentumot.','Forrás/Kereső/Válasz',`
darab|Darabolás|A havidíj egy bekezdésben, a hozzá tartozó feltétel a következőben van.|Mi maradjon együtt a keresési egységben?|A díj és az alkalmazási feltétele|Csak az összeg|Feltétel nélkül a kedvezmény mindenkire érvényesnek látszana.
cim|Fejléc|A dokumentumban négy különböző csomagnak van Alapdíj című szakasza.|Mi segít a szakasz megkülönböztetésében?|A szülőfejezet csomagneve|A betűméret önmagában|A fejezet útvonala megőrzi a rövid cím összefüggését.
ido|Hatály|A januári számlát áprilisban ellenőrzik. Márciusban változott az ár.|Melyik árlistát keresed vissza a januári díjhoz?|A januárban érvényeset|Mindig a legújabbat|A vizsgált szolgáltatási időszak határozza meg a megfelelő változatot.
szo|Pontos keresés|A felhasználó egy konkrét DT-407 hibakódra kérdez.|Melyik jel erős a találatok rangsorában?|A teljes kód pontos egyezése|A dokumentum hossza|Egyetlen eltérő számjegy másik hibát jelölhet.
rokon|Rokon értelmű szavak|A kérdésben roaming, a kézikönyvben barangolás szerepel.|Mivel bővítenéd a szó szerinti keresést?|Ellenőrzött szinonimapárral|Csak az eredeti szó ismétlésével|A két kifejezés ebben a témában ugyanarra a szolgáltatásra utal.
top|Találati keret|Az első három találat ugyanannak a lapnak három másolata.|Mit tegyél a háromhelyes keret feltöltése előtt?|Vond össze az azonos tartalmakat|Tartsd meg a három másolatot|Az ismétlődő találatok kiszoríthatják a kiegészítő információt.
rangsor|Újrarendezés|Húsz gyors találat közül csak kettő fér a válasz mellé.|Mire használható egy második rangsoroló?|A kérdés és a jelöltek részletes összevetésére|A dokumentumok véletlen cseréjére|A költségesebb ellenőrzést elegendő a már leszűkített halmazon futtatni.
ellentet|Forrásütközés|Két egyszerre hatályos dokumentum különböző díjat ír ugyanarra a csomagra.|Mit válaszolsz tisztázásig?|Jelzem az eltérést mindkét forrással|Közlöm a két díj átlagát|Az átlag egyik dokumentumban sem szerepel érvényes árként.
idezet|Bizonyíték|Az idézett mondat csak az alapdíjat tartalmazza, a válasz belépési díjat is állít.|Mihez kell még alátámasztás?|A belépési díjhoz|Az alapdíj betűméretéhez|Egy hivatkozás csak az általa ténylegesen alátámasztott állítást igazolja.
friss|Új index|A javított útmutató elkészült, a kereső még a régi bekezdést adja.|Mit ellenőrzöl a keresőben?|Az indexelt változat azonosítóját|Csak az új fájl ikonját|A forrás szerkesztése és a keresőindex frissítése külön művelet.`);
 course('koltseg','Költségek a gyakorlatban','gold','Bontsd fel egy fiktív szolgáltató működési költségeit.','Költség/Kalkuláció/Riport',`
fix|Fix költség|Az iroda bérleti díja havi 600 egység, a mintában forgalomtól független.|Mi történik a teljes bérleti díjjal kétszeres forgalomnál?|600 marad|1200 lesz|A vizsgált tartományban a szerződés szerinti havi díj állandó.
valtozo|Változó költség|Minden kiküldött levél 3 egységbe kerül.|Mennyibe kerül 80 levél?|240 egység|83 egység|A darabszámot az egy levélre jutó díjjal szorozzuk.
vegyes|Vegyes díj|A felhőszámlán 50 alapdíj és kérésenként 2 egység szerepel.|Mekkora a havi díj húsz kérésnél?|90 egység|40 egység|Az ötvenhez hozzáadódik húszszor kettő.
fajlagos|Fajlagos költség|A 600 egységnyi havi bérlet 200 ügyletet szolgál ki.|Mekkora az egy ügyletre jutó bérleti költség?|3 egység|300 egység|Az időszaki összeget ugyanazon időszak ügyleteinek számával osztjuk.
lepcso|Kapacitáslépcső|Egy szerver legfeljebb 100 ügyfelet kezel. Egy szerver díja 40.|Mennyi a szerverdíj 101 ügyfélnél egész szerverekkel?|80 egység|40,4 egység|A százegyedik ügyfélhez már kell egy második teljes szerver.
kulcs|Felosztási kulcs|A közös nyomtatás 300 egység. Az egyik részleg a lapok harmadát használta.|Laparányos felosztásban mennyi jut erre a részlegre?|100 egység|150 egység|A részleg részesedése egyharmad. Az egyenlő felosztás másik szabály lenne.
kozvetlen|Közvetlen tétel|Egy beszállító kizárólag az A projekthez számlázott munkát.|Hová rendeld a dokumentált projektköltséget?|Az A projekthez|Minden projektre egyenlően|A bizonylat közvetlen kapcsolatot teremt a munka és a projekt között.
fedezet|Egységfedezet|A csomag ára 12, változó költsége 7 egység.|Mennyivel járul hozzá egy csomag a fix költségekhez és az eredményhez?|5 egységgel|19 egységgel|Az egységfedezet az ár és az egységnyi változó költség különbsége.
nullszaldo|Fedezeti pont|A fix költség 200, csomagonként 5 a fedezet.|Hány csomagnál lesz nulla az eredmény a mintában?|40 csomagnál|1000 csomagnál|Negyvenszer öt éppen fedezi a kétszáz egységet.
kontroll|Felosztási kontroll|A közös költség 700, a részlegekre 250, 300 és 120 jutott.|Mekkora összeg maradt felosztatlanul?|30 egység|70 egység|A kiosztott összeg 670. A forrás és a felosztás különbségét tisztázni kell.`);
 course('forecast','Gördülő előrejelzés','emerald','Építs frissíthető havi előrejelzést, majd mérd a hibáját.','Tényadat/Modell/Előrejelzés',`
ablak|Időablak|Január végén a következő három teljes hónapot becsüljük.|Melyik hónap kerül be újonnan február zárásakor?|Május|Február|A február–április ablak március–májusra gördül.
naiv|Viszonyítás|Az előző hónap forgalma 420 volt.|Mit jósol a legutóbbi értéket továbbvivő alapmodell?|420-at|Automatikusan 462-t|Az egyszerű alapmodell nem feltételez tízszázalékos növekedést.
atlag|Mozgóátlag|Az utolsó három hónapban 90, 120 és 150 hívás volt.|Mekkora az egyenlő súlyú háromhavi átlag?|120|135|A három érték összege 360. Hárommal osztva 120-at kapunk.
sulyozott|Friss adat súlya|A két utolsó érték 100 és 140. Az újabb súlya 75%.|Mennyi a súlyozott becslés?|130|110|A korábbi értékből 25, az újabból 105 kerül a becslésbe.
szezon|Éves minta|A decemberi forgalom minden évben kiugró.|Melyik egyszerű bázis őrzi meg az éves szezont?|Az előző december|A novemberi napi minimum|Az azonos hónap az ünnepi időszak hatását is tartalmazhatja.
esemeny|Egyszeri hatás|A múlt havi 500 megrendelésből 100 egyszeri flottavásárlás volt.|Mekkora a flottavásárlás nélküli bázis?|400|600|A megjelölt egyszeri tételt levonjuk. Az eredeti tényadat ettől még 500 marad.
hiba|Előjeles hiba|A hibát tény mínusz becslés szerint definiáljuk. A tény 95, a becslés 105.|Mekkora a hiba ezzel az előjel-konvencióval?|−10|+10|A negatív érték itt túlbecslést jelez.
mae|Abszolút hiba|Két időszak hibája mínusz 8 és plusz 12.|Mekkora az átlagos abszolút hiba?|10|2|Az abszolút értékek átlaga tíz. Az előjeles átlag csak kettő.
visszateszt|Időrendi próba|A márciusi előrejelzés minőségét utólag vizsgálod.|Milyen adat kerülhet a március eleji modell bemenetébe?|Az akkor már ismert információ|A március végén lezárt forgalom|A később keletkezett adat használata indokolatlanul javítaná a tesztet.
verzio|Becslési változat|A januári és februári becslés is ugyanarra az áprilisra vonatkozik.|Melyik két időpontot őrzöd meg a becsléshez?|Készítés és célidőszak|Csak a célidőszak végét|A két dátum különválasztja a korai és a frissebb becslést.`);
 course('adat-minoseg','Adatminőségi ellenőrzések','sapphire','Vizsgáld meg egy ügyféltábla használhatóságát.','Adattár/Szabály/Hibalista',`
teljesseg|Teljesség|Ezer ügyfélből hetvennél hiányzik a régió.|Mekkora a régiómező kitöltöttsége?|93%|7%|Kilencszázharminc kitöltött értéket osztunk ezerrel.
egyedi|Egyediség|Száz sorban kilencvennyolc különböző kulcs van.|Mennyi a kulcsonkénti első előforduláson felüli sorok száma?|Kettő|Biztosan négy|Száz mínusz kilencvennyolc kettő. Az érintett kulcsok száma ebből még nem derül ki.
tartomany|Értéktartomány|Egy 1-től 5-ig terjedő elégedettségi skálán 9 szerepel.|Mi legyen a kilencessel az átlagolás előtt?|Jelölöm hibásként és ellenőrzöm|Önkényesen ötösre cserélem|A kilencesből nem következik az eredeti értékelés.
idegen|Árva rekord|Az egyik rendelés ügyfélkódja hiányzik a törzsadatokból.|Milyen ellenőrzés jelzi az árván maradt sort?|Kulcsegyezés keresése a törzsben|A rendelés összegének kerekítése|A hivatkozási kapcsolat a kód létezésétől függ.
friss|Frissesség|A riport reggel nyolckor készül, az utolsó forrásfrissítés előző nap nyolckor volt.|Mekkora az adatok kora órában azonos időzónában, óraátállítás nélkül?|24 óra|8 óra|A két időpont között pontosan egy nap telt el.
sorrend|Dátumpár|Egy hibajegy lezárása korábbra esik a megnyitásnál.|Mit vizsgálj a két dátum formátumán túl?|A mezők időbeli kapcsolatát|Csak az évszám hosszát|Két külön-külön szabályos időpont együtt ellentmondásos lehet.
formatum|Vezető nulla|A körzetkód 007, de számmá alakítva 7 jelenik meg.|Hogyan tartod meg az azonosító alakját?|Szöveges mezőként olvasom be|Egész számként összeadom|Az azonosító karakterei jelentést hordozhatnak, számolni nem szükséges velük.
eloszlas|Eloszlásváltás|A mobilcsatorna részaránya egy nap alatt 60%-ról 5%-ra esik.|Mi az első ellenőrzés a piaci magyarázat előtt?|A csatornakódok és a betöltés vizsgálata|Azonnal új trendet hirdetek|Egy átnevezett kód vagy kimaradt fájl is okozhat hirtelen eltolódást.
kuszob|Határérték|A szabály szerint 2% feletti hiány esetén áll meg az import.|Pontosan 2% hiánynál leáll-e ez a szabály?|Nem|Igen|A szigorúan nagyobb feltétel nem tartalmazza az egyenlőséget.
felelos|Javítási kör|Egy hibajegyet javítottnak jelöltek, de a következő kivonatban újra megjelent a tétel.|Mi igazolja a forrásjavítást?|Az ellenőrzés sikeres újrafuttatása az új adaton|A hibajegy színe|A hatás az új kivonatban mérhető. A státusz önmagában kevés.`);
 course('sql-elemzes','SQL elemzői minták','burgundy','Gondold végig a lekérdezések sorait és csoportjait.','Tábla/SQL/Találat',`
szam|Sorok száma|Öt sorból kettőben NULL az ár.|Mit ad a COUNT(ár) ebben a táblában?|3|5|A kifejezésre alkalmazott COUNT a nem NULL értékeket számolja. A COUNT(*) mind az öt sort venné.
szures|Csoportszűrés|Csak a száznál nagyobb összforgalmú régiókat kéred.|Hová kerül a SUM alapú feltétel a csoportosított lekérdezésben?|HAVING|WHERE|A WHERE a csoportképzés előtti sorokat szűri. A HAVING az elkészült csoportokat.
bal|Bal kapcsolás|Tíz ügyfélből nyolcnak van egy-egy rendelése.|Hány ügyfélsor marad bal oldali összekapcsolással, ha az ügyféltábla van balra?|10|8|A két rendelés nélküli ügyfél is megmarad, jobb oldalon üres mezőkkel.
szorzas|Többszörözés|Egy ügyfélhez három rendelés és két cím tartozik, mindkettőt csak ügyfélkód szerint kapcsolod.|Hány rendelés–cím pár keletkezik?|6|5|Minden rendelés mindkét címmel párba kerül. Összegzés előtt ellenőrizd a sorok jelentését.
null|Hiányvizsgálat|A lezárási idő hiányát keresed SQL-ben.|Melyik kifejezés vizsgálja a NULL értéket?|IS NULL|= NULL|A NULL-lal végzett szokásos egyenlőségvizsgálat eredménye ismeretlen.
unio|Összefűzés|Két azonos szerkezetű halmazban egy-egy teljesen azonos sor van.|Melyik művelet tartja meg mindkét előfordulást?|UNION ALL|UNION|A UNION kiszűri azonos eredménysorok ismétlődéseit.
ablak|Ablakfüggvény|Minden megrendelés mellé oda kell írni az ügyfél teljes forgalmát.|Melyik megoldás őrzi meg az egyedi sorokat?|SUM ablakfüggvény ügyfelenként|Csak ügyfelenkénti GROUP BY|Az ablakfüggvény a csoport eredményét minden odatartozó sor mellett megjelenítheti.
holt|Holtverseny|Két rekord azonos időponttal érkezett. A riport mindig ugyanazt az egy sort várja.|Mi biztosít egyértelmű rendezést?|Egyedi másodlagos rendezési kulcs|Csak az azonos időpont|A döntetlen feloldásához olyan kulcs kell, amely a két rekordot megkülönbözteti.
idosav|Hónaphatár|Időbélyeg alapján a teljes januárt válogatod ki.|Melyik felső határ fogja be a január végi törtmásodperceket is?|Február 1. éjfél előtt|Január 31. éjfélig a nap elején|A következő hónap kezdetét kizáró feltétel mellett január utolsó napja is teljes marad.
metszet|Létezés|Csak azt kérdezed, van-e legalább egy rendelése az ügyfélnek.|Mi akadályozza meg a sok rendelés miatti többszörözést?|Kapcsolt EXISTS feltétel az ügyfélsorokra|Minden rendelés közvetlen hozzákapcsolása|A létezésvizsgálat ügyfélsoronként egy logikai eredményt ad.`);
 course('sap-beszerzes','SAP · beszerzési esetek','emerald','Kövesd a fiktív vállalat rendeléseit a kéréstől az egyeztetésig.','Beszerzés/Bizonylat/Egyeztetés',`
igeny|Beszerzési igény|A hálózati csapat harminc routert kér a következő hónapra.|Mi rögzíti először a belső szükségletet a mintafolyamatban?|Beszerzési igény|Szállítói számla|A belső kérésből később lehet beszállítónak szóló rendelés.
egyseg|Egységváltás|A rendelés négy doboz, egy dobozban tizenkét kábel van.|Hány darab várható a raktárban?|48|16|A rendelési egységet a dobozonkénti mennyiséggel szorozzuk.
resz|Részszállítás|A száz darabos rendelésre hatvan darabot átvettek. A maradékot még várják.|Mennyi maradt nyitva a példában?|40 darab|60 darab|A megrendelt mennyiségből az elfogadott átvételt vonjuk le.
ar|Áreltérés|A rendelés darabára 20, a számla 22. Tíz darab érkezett.|Mekkora az összes áreltérés azonos pénznemben?|20|2|A két egységnyi darabonkénti eltérést mind a tíz darabra alkalmazzuk.
vissza|Visszaküldés|Negyven átvett eszközből ötöt visszaküldtek. Más mozgás nincs.|Mennyi a nettó beérkezés?|35 darab|45 darab|A visszaküldés az eredeti beérkezéssel ellentétes irányú mozgás.
par|Bizonylatlánc|A számlán a rendelési szám helyes, de több tétel van rajta.|Mi segít az adott anyag pontos párosításában?|A rendelés tételszáma is|Csak a szállító neve|Egy rendelés több anyagot és eltérő árakat is tartalmazhat.
tures|Tűréshatár|A gyakorlócégben legfeljebb 5 egység eltérést engednek automatikusan. Az eltérés 7.|Mi következik e szabály szerint?|Egyedi ellenőrzés|Automatikus elfogadás|A hét meghaladja a példában beállított határt. A tényleges határ cégenként eltérhet.
dupla|Számlamásolat|Ugyanaz a partner két azonos hivatkozású számlaképet küld.|Mit tegyél a második példány rögzítése előtt?|Ellenőrizd a korábbi bizonylat adatait|Adj hozzá véletlen számot a hivatkozáshoz|A hivatkozás módosítása elfedné az esetleges kétszeres beérkezést.
nyitott|Lezárás|A rendelésből egy darab hiányzik, és a partner már nem szállít többet.|Mi szükséges a fennmaradó igény lezárása előtt?|A maradék sorsának üzleti tisztázása|Nem létező átvétel rögzítése|A lezárási döntésnek összhangban kell lennie a valós árumozgással.`);
 course('sap-kontroll','SAP · zárási ellenőrzések','sapphire','Egyeztesd a könyvelési és kontrollingadatokat oktatási mintákon.','Könyvelés/Kontroll/Zárás',`
ceg|Szervezeti határ|A riport két vállalatkódot tartalmaz, a kivonat csak egyet.|Mit egyeztess az összegek összevetése előtt?|A vállalatkódok körét|A riport betűméretét|Eltérő szervezeti körnél a két összeg egyezése sem bizonyítja a teljességet.
datum|Könyvelési nap|A számlakelte március, a könyvelési dátum április. A példa naptári hónapokat használ.|Melyik hónapot vizsgálod a könyvelési dátum szerinti riportban?|Áprilist|Márciust|A bizonylat kelte és a könyvelési dátum eltérő fogalom.
penz|Pénznem|Egy sor összege 100 euró, a másiké 100 forint.|Mire van szükség közös érték kimutatásához?|Egységes pénznem és dokumentált átváltás|A két számszerű érték összeadására|Különböző egységeket csak egységesítés után összesíthetünk.
hely|Költséghely|A havi irodabérletet az üzemeltetés viseli.|Melyik dimenzió segít megmutatni a felelős szervezeti területet?|A költséghely|A számla oldalszáma|A költséghely a példában a költséget viselő területhez rendeli a tételt.
rendeles|Belső rendelés|Egy egyszeri konferencia kiadásait több részleg fizeti.|Melyik gyűjtő segít elkülöníteni az eseményt a mintában?|Közös belső rendelés|Minden kiadás külön pénzneme|A rendezvény költségei azonos gyűjtőn követhetők a szervezeti bontás mellett.
elszamolas|Elszámolás|A belső rendelés 900 egységét 60 és 40 százalékban osztják fel.|Mennyi jut a második fogadóra?|360|540|A második részesedése 40 százalék. A két rész összege 900.
storno|Sztornópár|Egy 80-as téves tételt ugyanabban a hónapban teljesen visszafordítottak.|Mekkora a két mozgás együttes nettó hatása?|0|160|A két ellentétes előjelű összeg kiegyenlíti egymást, de mindkét bizonylat megmarad.
nyit|Nyitott tétel|Egy 120-as követelésből 90-et rendeztek, más korrekció nincs.|Mekkora összeg vár még rendezésre?|30|90|A gazdasági egyenleg 120 mínusz 90. A megjelenő tételsorok az elszámolástól függhetnek.
bizonyitek|Zárási nyom|Az egyeztetés eltérése tegnap eltűnt, de a riport azóta megváltozott.|Mi teszi megismételhetővé a tegnapi kontrollt?|Mentett kivonat, szűrők és ellenőrzési időpont|Csak egy zöld jelölő|A rögzített változat és a futtatási paraméterek együtt teszik visszakereshetővé az eredményt.`);
 course('arch-dontes','Architektúra · tervezési döntések','burgundy','Válassz megoldást a szolgáltatás valós terheléséhez.','Igény/Tervezés/Rendszer',`
cel|Mérhető igény|A megrendelő gyors portált szeretne.|Melyik igény tesztelhető közvetlenül?|A kérések 95%-a két másodpercen belül válaszol adott terhelésnél|Legyen villámgyors|Az időkeret, az arány és a terhelés együtt teszi mérhetővé az elvárást.
csucs|Csúcsforgalom|Óránként 3600 kérés érkezik, de mind az első percben.|Mennyi a terhelt perc átlagos másodpercenkénti forgalma?|60 kérés|1 kérés|A 3600 kérést hatvan másodpercre kell elosztani a terhelt percben.
tartalek|Tartalék|Négy azonos kiszolgáló egyenként 50 kérést kezel másodpercenként.|Mekkora marad az elméleti kapacitás egy példány kiesésekor?|150 kérés másodpercenként|200 kérés másodpercenként|Három működő példány marad. A számítás független kiszolgálókat feltételez.
szinkron|Várakozás|A felületnek rögtön szüksége van a számított árra a folytatáshoz.|Mire várjon a következő képernyő?|Az ár vagy egy egyértelmű hiba megérkezésére|Egy tetszőleges időzítő lejártára|Az idő múlása önmagában nem igazolja az eredmény elkészültét.
hatter|Háttérmunka|A havi kimutatás húsz percig készül.|Mit érdemes azonnal visszaadni a felhasználónak?|Feladatazonosítót és állapotkövetést|Véglegesnek címkézett üres fájlt|A háttérmunka átvétele és sikeres befejezése két külön esemény.
gyors|Gyorsítótár|Az óránként módosuló katalógus egy napig marad a tárolóban.|Mivel csökkenthető az elavult árak ideje?|Érvénytelenítéssel árváltozáskor|A tárolási idő növelésével|A korábbi másolatot a változás után friss adatra kell cserélni.
hatar|Szolgáltatáshatár|Két új modul minden kérésnél húszszor hívja egymást.|Mit vizsgálj további szétválasztás előtt?|A közös adatigényt és a felelősségi határt|Csak a modulok nevét|A sok apró hálózati kör többletkésést és több hibalehetőséget jelenthet.
dontes|Döntési napló|A csapat két adattár közül az egyszerűbbet választotta a rövid határidő miatt.|Mi kerüljön a döntés mellé?|Alternatívák, indok és vállalt korlátok|Csak a győztes termék neve|Az indokból később felismerhető, mikor változtak meg a választás feltételei.
pilot|Próbaterhelés|A bemutatón tíz felhasználó volt, induláskor ezret várnak.|Melyik próba ad több információt indulás előtt?|Életszerű terhelési mintával végzett mérés|A bemutatóvideó újranézése|A bemutató igazolhat funkciókat, de nem bizonyítja a kívánt kapacitást.`);
 course('uzem','Megfigyelhetőség','emerald','Fejtsd meg a fiktív ügyfélportál üzemeltetési jelzéseit.','Portál/Mérés/Jelzés',`
naplo|Eseménynapló|Egyetlen hibás megrendelés útját kell visszakeresni.|Mi segít az összetartozó naplósorok kiválasztásában?|Közös kérésazonosító|Csak az azonos másodperc|Egy másodpercen belül sok független kérés is futhat.
mero|Mérőszám|Percenként szeretnéd látni a lezárt jegyek darabszámát.|Mit ábrázolj időben?|Az időablakonkénti lezárásokat|Az utoljára lezárt jegy címét|A darabszám idősora összevethető a beérkezések ütemével.
nyom|Elosztott nyom|Az ügyfél négyszáz milliszekundumot vár, ebből háromszáz a keresőben telik.|Hol érdemes először részletes időmérést végezni?|A keresőben|A tíz milliszekundumos formázásban|A kereső a teljes idő háromnegyedét teszi ki ebben a kérésben.
hiba|Hibaarány|Kétezer kérésből negyven hibás.|Mekkora a kérések hibaaránya?|2%|20%|Negyven osztva kétezerrel 0,02. Százalékban ez kettő.
p95|Lassú válaszok|A száz időtartamot növekvően rendezted. A felső rang módszerét használod.|Melyik elem adja a 95. percentilist?|A 95. elem|Az utolsó öt átlaga|A keresett rang száz elemnél pontosan 95. Más becslési módszerek eltérhetnek.
sor|Sorhossz|Percenként 120 jegy érkezik, száz készül el. Nincs kieső jegy.|Mennyivel nő öt perc alatt a várakozók száma?|Százzal|Hússzal|Percenként húsz jegy marad bent, öt perc alatt száz.
jel|Tartós jelzés|A szabály három egymást követő hibás perc után jelez. A minta hibás, jó, hibás, hibás.|Megszólal a jelzés a negyedik perc végén?|Még nem|Igen, mert összesen három perc hibás|A jó perc megszakítja az egymást követő hibák sorozatát.
ures|Hiányzó mérés|Az adatgyűjtő leállt. A grafikonon üres szakasz látszik.|Mit állíthatunk a tényleges forgalomról ebben az időben?|A mérésből nem tudjuk meg|Biztosan nulla volt|A mérő kiesése és a szolgáltatás forgalma két eltérő jelenség.
helyreallas|Helyreállás|A hibaarány visszaesett, de még tízezer jegy vár feldolgozásra.|Mi jelzi a korábbi lemaradás megszűnését?|A várósor visszatérése a szokásos szintre|Az első sikeres kérés|Az új kérések sikere mellett a régi feladatokat is fel kell dolgozni.`);
 course('termek','Digitális termékelemzés','sapphire','Értsd meg a tanulók útját egy oktatási alkalmazásban.','Tanuló/Esemény/Mutató',`
aktiv|Aktív tanuló|Az aktivitás feltétele egy lecke megnyitása. Anna csak bejelentkezett, Béla három leckét nyitott meg.|Hány aktív tanuló van ebben a mintában?|Egy|Három|Személyeket számolunk, a többszöri megnyitás ugyanahhoz az emberhez tartozik.
tolcser|Tölcsér|Száz látogatóból hatvan indít leckét, közülük harminc befejezi.|Mekkora a befejezési arány az indítók között?|50%|30%|A nevező az indítók hatvanfős csoportja.
lemorzsolodas|Lemorzsolódás|Nyolcvanan megnyitják a kvízt, hatvanan beküldik.|Hányan maradnak ki a két lépés között?|Húszan|Negyvenen|A nyolcvan indulóból kivonjuk a hatvan beküldőt.
kohorsz|Kohorsz|A januárban kezdőket szeretnéd követni márciusig.|Mitől marad összehasonlítható a csoport?|Az első kezdés hónapja rögzíti a tagságot|Mindig az adott havi újakat adjuk hozzá|A rögzített induló csoport változását így nem keverjük az új belépőkkel.
visszateres|Visszatérés|A múlt héten kezdett ötven tanuló közül húsz ezen a héten is tanult.|Mekkora a következő heti visszatérés?|40%|60%|Húsz visszatérő jut ötven indulóra. A hatvan százalék a kimaradók aránya.
ido|Tanulási idő|A böngészőlap nyitva maradt ebéd közben is.|Mi közelítheti jobban az aktív tanulást?|Láthatóság és aktivitás együttes vizsgálata|A teljes megnyitási idő feltétel nélkül|A nyitott lap önmagában nem bizonyít figyelmet. Az aktivitás is csak közelítés.
esemeny|Ismételt kattintás|Egy lassú gombra kétszer kattintanak, a rendszer egy vizsgát hoz létre.|Melyik eseményt számold az elindított vizsgákhoz?|Az egyedi vizsga létrejöttét|Az összes kattintást|A szándék ismétlődhet, miközben az üzleti eredmény egyszer jön létre.
szelet|Eszközbontás|Összességében nő a teljesítés, de mobilon csökken.|Mit mutass az átlag mellett?|Eszközönkénti arányt és csoportméretet|Csak a legjobb asztali eredményt|Az eltérő összetétel az összesített trendet is megváltoztathatja.
cel|Ellensúly|Az új gyorsgomb több befejezést hoz, de a kvízpontszám csökken.|Mit kövess a befejezések mellett?|A tudáspróba eredményét|Csak a gomb megnyomásainak számát|A gyorsabb végigérés és a megértés külön mérendő.`);
 course('ai-iroda','AI az irodában','burgundy','Ellenőrizhető szövegfeladatok az értekezlettől a heti jelentésig.','Jegyzet/AI/Ellenőrzés',`
teendo|Teendőlista|A jegyzetben ez áll: Éva péntekig ellenőrzi a készletet.|Melyik három mező őrzi meg a vállalást?|Felelős, feladat, határidő|Fájlnév, oldalszám, betűtípus|Az eredeti mondatból mindhárom szükséges adat közvetlenül kinyerhető.
feltetel|Feltételes ígéret|A beszélő csak jóváhagyás esetén vállalja az indulást.|Mi maradjon meg az összefoglalóban?|A jóváhagyási feltétel|Feltétel nélküli indulási ígéret|A feltétel elhagyása megváltoztatná a vállalás jelentését.
hiany|Ismeretlen felelős|A jegyzőkönyv szerint frissíteni kell a táblát. Nincs megnevezve ember.|Mit írjon a felelős mezőbe az asszisztens?|Nincs megadva|Az értekezlet első résztvevőjét|A részvétel nem jelent feladatvállalást.
hangnem|Címzett|A műszaki naplóból vezetői tájékoztató készül.|Mi kerüljön a nyitómondatba?|Az ügyfelekre gyakorolt hatás|A napló összes belső mezőneve|A címzett így rögtön érti a probléma jelentőségét. A részletek később következhetnek.
kivonat|Rövidítés|Öt bekezdésből egyet tartasz meg, miközben az utolsóban fontos kivétel szerepel.|Mire figyelj a tömörítéskor?|A lényeges kivétel maradjon benne|Csak az első mondat maradjon meg|Egy kivétel meghatározhatja, kikre vonatkozik a teljes állítás.
tabla|Oszlopséma|Szabad szövegből táblázatot kérsz további feldolgozásra.|Mit adj meg előre a modellnek?|Oszlopneveket, típusokat és hiányjelölést|Csak annyit, hogy legyen szép|Az egységes szerkezet lehetővé teszi a sorok automatikus ellenőrzését.
forditas|Fordítás|Egy kétnyelvű ajánlatban szerepel az AX-41 termékkód.|Mit ellenőrizz a fordítás után külön is?|A kódok és számértékek egyezését|Csak a bekezdések hosszát|A gördülékeny szövegben is maradhat átírt termékkód vagy összeg.
verziok|Változáslista|A szerződési minta két változatában tízről nyolc napra módosult a válaszidő.|Melyik kivonat teszi ellenőrizhetővé a változást?|Korábbi és új érték a bekezdés megjelölésével|Csak annyi, hogy rövidebb lett|A két érték és a szöveghely alapján visszakereshető a módosítás.
atadas|Végső olvasás|Egy tervezetben még szerepel a címzett neve helyett egy helyőrző.|Mit tegyél a véglegesítés előtt?|Ellenőrizd a címzettet és az összes helyőrzőt|Hagyd a helyőrzőt a kiküldött levélben|Az utolsó ellenőrzés a sablonból visszamaradt kitöltetlen adatokat is lefedi.`);
})();
