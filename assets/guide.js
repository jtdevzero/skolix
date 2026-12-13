'use strict';
// Az URL-ek bibliográfiai adatok. Megjelenítéskor nem indul külső kérés.
window.Guide45=(()=>{
 const refs=[
  "https://docs.python.org/3/tutorial/datastructures.html",
  "https://www.postgresql.org/docs/current/tutorial-join.html",
  "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema",
  "https://learn.microsoft.com/en-us/power-query/merge-queries-overview",
  "https://otexts.com/fpp3/accuracy.html",
  "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall",
  "https://www.w3.org/TR/WCAG22/",
  "https://arxiv.org/abs/2005.11401",
  "https://arxiv.org/abs/1706.03762",
  "https://docs.python.org/3/library/csv.html",
  "",
  "https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository",
  "https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/",
  "https://learn.microsoft.com/en-us/power-query/append-queries",
  "https://otexts.com/fpp3/simple-methods.html",
  "https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Offline_and_background_operation",
  "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status",
  "https://www.sap.com/products/erp/what-is-erp.html",
  "https://modelcontextprotocol.io/docs/learn/architecture",
  "https://sre.google/sre-book/service-level-objectives/",
  "https://www.nist.gov/itl/ai-risk-management-framework",
  "https://www.postgresql.org/docs/current/indexes-intro.html",
  "https://otexts.com/fpp3/tscv.html",
  "https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets",
  "https://learn.microsoft.com/en-us/power-query/data-types"
,
"https://docs.python.org/3/library/itertools.html","https://openstax.org/books/principles-managerial-accounting/pages/7-4-prepare-flexible-budgets","https://csrc.nist.gov/pubs/fips/180-4/upd1/final","https://pages.cs.wisc.edu/~remzi/OSTEP/","https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/","https://owasp.org/www-project-top-ten/","https://web.dev/articles/vitals","https://www.tmforum.org/oda/open-apis/directory/usage-management-api-TMF635/v4.0","https://research.google/pubs/measuring-the-user-experience-on-a-large-scale-user-centered-metrics-for-web-applications/","https://learn.microsoft.com/en-us/azure/architecture/patterns/competing-consumers"];
 const topics=[
 ['kripto',27,'NIST · Secure Hash Standard','A lenyomat egy adathoz számítható rövid érték.','Különítsd el az adat sértetlenségét, a titkosságot és az eredet igazolását.','Fogalmazd meg, melyik tulajdonságot képes igazolni az adott ellenőrzés, és melyikhez szükséges további bizonyíték.'],
 ['oprendszer',28,'Arpaci-Dusseau · Operating Systems: Three Easy Pieces','Az operációs rendszer osztja meg a gép erőforrásait a programok között.','Kövesd végig, melyik művelet vár a processzorra, és melyik vár adatra.','Határozd meg a megosztott állapotot. Hogyan függ az eredmény a műveletek sorrendjétől?'],
 ['tervezes',29,'Microsoft · Architektúratípusok','A részek feladatát és együttműködését tervezzük meg.','Rajzold körbe azt a legkisebb részt, amelyet egy új igény miatt módosítani kellene.','Állíts szembe két változatot azonos terhelés mellett. Hogyan változik az üzemeltetési költség?'],
 ['webbiztonsag',30,'OWASP · Top 10','A webes alkalmazás adatait és funkcióit védeni kell.','Írd össze, melyik szerepkörnek milyen adatra van szüksége.','A felülvizsgálatban az adatgazda, a kockázat és a védelmi intézkedés felelőse is kapjon helyet.'],
 ['app-teljesitmeny',31,'Google · Web Vitals','Más a tartalom megjelenésére és a válaszra várni.','Kövesd külön a betöltést, a reakciót és az elmozduló felületeket.','A gyors fejlesztői gép mellett lassabb készüléken, több futásból becsüld a teljesítményt.'],
 ['dunatel dontes-telco',32,'TM Forum · TMF635 Product Usage Management','A használati esemény megmutatja, mi történt az előfizetéssel.','Egyeztesd az eseményazonosítót, az időpontot és a mért egységet.','A fiktív díjazást különítsd el a használati rekordtól. Ugyanaz a forgalom más szerződéssel eltérő díjat eredményezhet.'],
 ['termek',33,'Google Research · Felhasználói élmény mérése','Először írd le, mi lenne siker a felhasználó számára.','Keress olyan megfigyelhető viselkedést, amely közelíti a célt.','Mely esetek növelik a mutatót úgy, hogy a tényleges felhasználói élmény romlik?'],
 ['elosztott',34,'Microsoft · Versengő fogyasztók','Több dolgozó osztozhat ugyanazon a várólistán.','Vizsgáld meg egy feladat útját a kiosztástól a lezárásig.','Melyik művelet mehet végbe többször? Tedd láthatóvá a közös állapot módosítását.'],
 ['riport-terv koltseg dontes-terv',26,'OpenStax · Rugalmas költségtervezés','A mennyiség és az egységár külön is változhat.','A tervár és a ténymennyiség szorzata köztes állapot. Innen mérhető az árváltozás hatása.','Ellenőrizd a bontás alapját. A volumen- és árhatások összege azonos feltételek mellett a teljes változás.'],
 ['batch',25,'Python · Kötegek és iterátorok','A rekordokat kisebb csoportokban is kezelhetjük.','Az utolsó kötegben maradhat üres hely.','A párhuzamosítás hatását külön mérd a sorban állási időtől.'],

 ['dontes-python-lista algo nyelvek',0,'Python · Adatszerkezetek','A listát számozott rekeszekként képzelheted el.','A tartalom és a rá mutató változónév külön dolog. Írd fel, melyik lépés módosítja az eredeti elemeket.','Vizsgáld meg az üres bemenetet és a közös hivatkozásokat is. Ugyanazt a tárat látja minden változó?'],
 ['dontes-python-fajl',9,'Python · CSV','Az idézőjel a mező részeként is megőrizhet egy vesszőt.','Írj ki, majd olvass vissza egy ékezetes, vesszős nevet. Egyezik a mezők száma?','Rögzítsd a kódolást és a CSV-dialektust. A részleges hibákat külön naplózd.'],
 ['sql-elemzes sql-gyakorlat dontes-szamla riport-adat',1,'PostgreSQL · Táblakapcsolatok','Egy bal oldali tételhez több találat is tartozhat.','Írd fel az eredeti és a kapcsolt tábla sorszámát, majd számold meg az egyedi kulcsokat.','Vizsgáld külön a kulcs nélküli és az ismétlődő sorokat. A DISTINCT önmagában nem igazolja az összeg helyességét.'],
 ['dontes-bi dontes-adatmodell vizualizacio dontes-diagram',2,'Microsoft · Csillagséma','A tény egy esemény, a dimenzió a hozzá tartozó leírás.','Fogalmazd meg, mit jelent pontosan egy sor. Ehhez igazítsd az összesítést.','Próbálj ki több kapcsolatot és időszakot. A teljes értékhez vissza kell vezetni a részösszegeket.'],
 ['dontes-query adatmernok',3,'Microsoft · Power Query egyesítés','Azonos kulcs köti össze a két forrást.','Azonosítsd a bal táblát. Melyik sorát kell megőrizni találat nélkül is?','A forrásonkénti darabszám és a kivétellista összevetésével válaszd szét a hiányt és a többszörözést.'],
 ['forecast dontes-becsles',4,'Hyndman és Athanasopoulos · Előrejelzési hibák','Az előrejelzés értékét később a ténnyel vetjük össze.','A hiba előjele az irányt, az abszolút értéke a nagyságot mutatja.','Azonos tesztidőszakon hasonlítsd össze a modelleket. Nulla tényérték mellett a hagyományos százalékos hiba nem értelmezhető.'],
 ['ai-teszt gt-alapok',5,'Google · Osztályozási mutatók','Egy téves riasztás és egy kihagyott eset eltérő hibát jelent.','A precizitás a jelzéseken, a visszahívás a valódi pozitívakon belül vizsgálja a találatokat.','Különítsd el a fejlesztői és a végső tesztmintát. A küszöb hatását a kétféle hiba költségével együtt mérd.'],
 ['hozzaferhetoseg',6,'W3C · WCAG 2.2','A felület többféle érzékeléssel és bevitellel is használható legyen.','Próbáld meg a teljes folyamatot egér nélkül. Mindig látszik, melyik vezérlő aktív?','Képernyőolvasóval ellenőrizd az állapotváltozások bejelentését és a fókusz visszatérését.'],
 ['rag tudasbazis dontes-rag-proba',7,'Lewis és társai · Retrieval-Augmented Generation','A kereső részleteket emel ki, a modell ezekből is dolgozhat.','A találati listát és a végső állítást külön ellenőrizd.','Mérd külön a keresési hibát és a forrástól eltérő válaszokat. Ismételd meg a próbát válasz nélküli kérdésekkel.'],
 ['llm',8,'Vaswani és társai · Attention Is All You Need','A szöveg elemei a környezetükből is kapnak információt.','Egy figyelmi fej súlyozva egyesíti a hozzáférhető értékeket.','Különítsd el az architektúrát a tanítási céltól. Mely pozíciók maradnak láthatók az adott maszk mellett?'],
 ['git eletciklus',11,'Git · Változások rögzítése','A commit a projekt egy rögzített állapotát jelöli.','Hasonlítsd össze a munkafájlban és a következő commitra kijelölt változatot.','A konkrét verziót azonosítóval rögzítsd. Így később ugyanaz a változat vizsgálható.'],
 ['devops felho',12,'Docker · Konténerek','A konténerben a program a futáshoz szükséges környezetet is megkaphatja.','Válaszd szét a képfájlt, a futó példányt és a tartós adatot.','Milyen adatok maradnak meg a példány cseréjekor? Ellenőrizd tiszta környezetben is.'],
 ['idosorok dontes-ido statisztika',22,'Hyndman és Athanasopoulos · Időrendi visszamérés','Az időpontok sorrendje a feladat része.','Jelöld a becslés pillanatát, és csak az akkor elérhető adatokat használd.','Ismételd meg a visszamérést több kezdőponttal és előrejelzési horizonttal.'],
 ['offline-first push mobil-alapok',15,'MDN · Offline működés','A helyi másolat kapcsolat nélkül is használható.','Válaszd szét az alkalmazás fájljait és a felhasználó adatait.','Vizsgáld a félbeszakadt frissítést és a régi gyorsítótárral indított új verziót.'],
 ['api web halozat',16,'MDN · HTTP válaszkódok','A kérésre kapott válasz állapotot is jelez.','A megérkezett hibaválasz és a válasz nélküli időtúllépés eltérő állapot.','Ismétlés előtt tisztázd, lehetett-e már hatása az első műveletnek.'],
 ['erp sap-alapok sap-fico sap-mm-sd sap-pp sap-basis-abap sap-bevezetes sap-kontroll sap-beszerzes dontes-rendeles',17,'SAP · Az ERP alapjai','A vállalati folyamatok közös adatokra támaszkodnak.','Kövesd a bizonylat azonosítóját a keletkezésétől a riportig.','A példát a konkrét vállalati beállításokkal egyeztesd. A helyi szabály és a termék általános lehetősége eltérhet.'],
 ['mcp agent agent-terv dontes-agent-proba',18,'MCP · Architektúra','A program egy jól körülírt művelethez eszközt hívhat.','Válaszd külön a kérés elkészítését és a tényleges végrehajtást.','Ellenőrizd a jogosultságot és az eredmény igazolását. Mi történik, ha a válasz elveszik?'],
 ['megbizhatosag rendszer uzem dontes-ugyfel dontes-munka arch-dontes',19,'Google SRE · Szolgáltatási célok','A felhasználó által tapasztalt eredményt mérjük.','Az elvárt szinthez időablakot és mérési szabályt is adj.','Határozd meg a számláló és a nevező határait. Mely esetek maradtak ki?'],
 ['ai-gyakorlat ai-iroda riport-ai dontes-prompt dontes-forras biztonsag',20,'NIST · AI kockázatkezelés','A válasz helyességét a konkrét cél alapján értékeld.','Mely állítást támasztja alá a bemenet, és mit kell még ellenőrizni?','Nevezd meg az emberi döntés helyét, a hibás kimenet következményét és a visszajelzés módját.'],
 ['adatbazis',21,'PostgreSQL · Indexek','Az index külön keresési útvonalat adhat az adatokhoz.','Mérd külön az olvasás és az írás költségét.','A valós lekérdezési mintával és adateloszlással hasonlíts össze két megoldást.'],
 ['mlops ab-teszt dontes-kiserlet',23,'Google · Adathalmazok felosztása','A kipróbáláshoz félretett adatok segítenek ellenőrizni a megoldást.','A próba előtt írd le, mi számít sikernek.','Vizsgáld meg, hogy a mintavétel vagy a tuning során felhasznált információ befolyásolhatta-e a végső értékelést.'],
 ['dontes-excel adat-minoseg',24,'Microsoft · Power Query adattípusok','A számnak látszó azonosító gyakran szöveg.','Válassz adattípust a mező szerepe szerint. Tartsd meg a nyers értéket az összevetéshez.','Ellenőrizd az átalakítást több területi formátummal és hiányzó értékkel.']
 ];
 const mapping=new Map();
 for(const row of topics)for(const id of row[0].split(' '))mapping.set(id,row);
 const prerequisites={rag:'llm',mcp:'agent',mlops:'gt-alapok',tudasbazis:'rag',forecast:'idosorok','sql-elemzes':'sql-gyakorlat','sap-fico':'erp','dontes-query':'dontes-excel','dontes-bi':'dontes-adatmodell','dontes-szamla':'sap-mm-sd','dontes-agent-proba':'agent-terv','dontes-rag-proba':'rag','dontes-becsles':'forecast','dontes-python-fajl':'dontes-python-lista','riport-terv':'riport-adat','riport-ai':'riport-terv'};
 function topic(k,l){
   if(k.id.startsWith('muhely-')){
     return mapping.get(({Kulcs:'sql-gyakorlat',Minta:'ai-teszt',Terv:'dontes-terv',Forrás:'batch'})[k.leckek[1].n[0][1]]);
   }
   return mapping.get(k.id);
 }
 function extra(k,l,esc){
   const t=topic(k,l);
   const id=prerequisites[k.id],base=AK.kurzusok.find(x=>x.id===id);
   let h=base?'<a class="jump" href="#/l/'+esc(id)+'/'+esc(base.leckek[0].id)+'">Ajánlott alap · '+esc(base.cim)+' →</a>':'';
   h+='<details class="source45"><summary>Háttér és ellenőrzés</summary><p>'+esc(k.cim)+' · '+esc(l.cim)+'</p>';
   if(t)h+='<p>Kapcsolódó szakirodalom · '+esc(t[2])+'</p><code>'+esc(refs[t[1]])+'</code>';
   else h+='<p>Saját oktatási példa. Ehhez a témához még nincs külön forráshivatkozás.</p>';
   return h+'<p>Az esetek adatai szemléltető jellegűek. A szakirodalom a témához ad hátteret, az egyes feladatokért a Skolix felel.</p></details>';
 }
 return {topic,extra};
})();
