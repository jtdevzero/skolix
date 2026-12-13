/* Vállalati számolóműhely. Szerkesztett esetek, közös számítási és ellenőrzési szabályok.
   K = kétosztályos mérés, F = kötegelt feldolgozás, T = két tábla, P = terv és tény. */
(()=>{
 const catalog=[
 ['AI és agentek',110,`
K|RAG · relevancia|dokumentum|A kereső által ajánlott találatokat két szerkesztő címkézi.|A relevanciát az eredeti kérdéshez mérd|A dokumentum hosszát használd címkének|Rövid bekezdés is tartalmazhatja a teljes választ.
K|Agent · átadás embernek|jegy|Egy agentnek a bizonytalan ügyeket szakértőhöz kell irányítania.|A szakértő döntése legyen a referencia|Az agent indoklását fogadd el referenciaként|Saját döntésével összevetve a rendszer tévedései eltűnnének.
F|Beágyazások kötegelése|szövegrész|Egy kézikönyv darabjaiból vektorok készülnek.|Őrizd meg a forrás és a darab azonosítóját|Csak a vektorok sorrendjét tárold|Újrafeldolgozáskor a sorrend megváltozhat.
P|Modellhívások kerete|modellhívás|Egy zárt tesztben minden hívás azonos díjú.|Külön mérd a darabszám és a díj hatását|Csak a teljes számlát hasonlítsd össze|Azonos összköltség mögött is állhat kevesebb, drágább hívás.
T|Eszközhívások nyomon követése|hívás|A hívásokhoz eredménynaplót kapcsolsz.|Hívásazonosító alapján párosíts|A válasz hosszával párosíts|Azonos hosszúságú válasz több különböző kéréshez tartozhat.
K|Válaszok forráshűsége|állítás|A modell állításait forrásrészletekhez veted össze. A pozitív címke a támogatott állítás.|Az állítást alátámasztó szöveghelyet keresd|A hivatkozások darabszámát ellenőrizd csupán|Egy valódi hivatkozás sem feltétlenül igazolja az adott mondatot.
F|Értékelő futások|teszteset|Az új modellváltozatot változatlan tesztsoron futtatod.|Rögzítsd a modell és a tesztsor verzióját|Minden futás közben frissítsd a mintát|Két eltérő mintából kapott pontszám különbsége félrevezető lehet.
P|Képfeldolgozás költsége|kép|Két belső képfeldolgozó folyamat azonos felbontással dolgozik.|Egyeztesd a kimeneti minőséget is|Mindig a legolcsóbb képet válaszd|Egy olcsó, de újrakészítendő kép növeli a tényleges költséget.`],
 ['Python és automatizálás',70,`
F|Python · CSV-olvasás|sor|A csv.reader soronként adja vissza a rekordokat.|Állítsd be a fájl tényleges elválasztóját|Darabold a sorokat minden vesszőnél|Az idézőjelbe zárt vessző egy mező része is lehet.
T|Python · szótáras illesztés|termék|A termékekhez árlistát csatolsz dict segítségével.|A dict építése előtt ellenőrizd az ismétlődő kulcsot|Egy dict minden ismétlődő értéket külön tárol|Ugyanannak a kulcsnak az új értéke felülírja az előzőt.
F|Python · generátorok|elem|Egy generátor adagolja a mérési pontokat.|Második bejáráshoz készíts új generátort|Ugyanazt a kimerült generátort járd be újra|A kimerült generátor a következő bejáráskor nem ad új elemet.
K|Python · pytest és hibajelzés|teszt|A hibásnak jelzett eseteket kézzel is ellenőrizted.|Különítsd el a hibás elvárást a programhibától|Minden piros tesztet tekints programhibának|Az elavult elvárás is megbuktathat egy működő függvényt.
F|Ütemezett fájlimport|fájl|Az éjszakai Python-feladat megszakítás után újraindul.|Csak sikeres feldolgozás után jelöld késznek a fájlt|Már a megnyitáskor jelöld késznek|Egy félbeszakadt írás után a korai jelölés adatvesztést okozhat.`],
 ['SQL és adatplatform',65,`
T|SQL · LEFT JOIN|ügyfél|Az ügyféllistát rendelésekhez kötöd.|A bal oldali kulcsot számold DISTINCT-tel az egyedi ügyfélszámhoz|COUNT(*) minden esetben egyedi ügyfelet ad|Egy ügyfél több rendelésben szerepelhet.
T|SQL · hiányzó párok|számla|A számlákhoz befizetéseket rendelsz.|A jobb oldal nem üres azonosítóján keresd az illesztés utáni NULL-t|A nulla összeg mindig hiányzó pár|A tényleges nulla és a hiányzó találat eltér.
F|ETL · növekményes betöltés|rekord|Az adattárház időbélyeg alapján olvas új sorokat.|Azonos időponthoz használj kiegészítő rendezési kulcsot|A másodperc mindig egyedi|Egyszerre több rekord érkezhet.
K|Adatminőségi riasztások|sor|Egy ellenőrzés a hibás adatsorokat jelöli.|Ellenőrizz véletlenül kiválasztott jelöletlen sorokat is|Csak a jelölt sorokat vizsgáld|Kihagyott hibákat a jelöletlen oldalon találsz.
T|Dimenziók időbeli illesztése|eladás|A rendeléskori ügyfélbesorolást keresed.|A dátum essen a verzió érvényességi tartományába|Mindig az aktuális besorolást használd|A mai besorolás eltérhet a korabelitől.`],
 ['Excel és Power BI',55,`
T|Excel · XKERES|cikkszám|A cikkszámhoz a törzsadatból leírást keresel.|Vizsgáld meg a törzs duplikációit|Az első találat bizonyítja az egyediséget|Egy visszaadott érték elfedhet második találatot.
F|Power Query · frissítés|forrássor|Több havi fájlt fűzöl egymás alá.|Egyeztesd az oszlopneveket és típusokat|Csak az oszlopszámot egyeztesd|Az azonos darabszám nem garantálja azonos mezők jelenlétét.
T|Power BI · kapcsolatok|tétel|A ténytáblához terméktörzset kapcsolsz.|Ellenőrizd az egy oldali kulcs egyediségét|Figyelmen kívül hagyhatod a törzs ismétlődéseit|A többszörös kulcs megváltoztathatja a kapcsolat számosságát.
P|Excel · költséghíd|licenc|Egy munkalapon a licencek éves díját bontod fel.|Külön oszlopba tedd a mennyiségi és díjhatást|A százalékos eltéréseket egyszerűen add össze|Az egymásra ható változások szorzattagot is adnak.`],
 ['Controlling',65,`
P|Beszerzési eltérés|alkatrész|Az üzem egyféle alkatrész beszerzését vizsgálja.|Egyeztesd a mennyiségi egységet|A doboz és a darab közvetlenül összeadható|A kiszerelés eltérése torzítja az egységárat.
P|Kapacitástervezés|munkaóra|A havi külsős munkadíjat tervezed.|A teljesített órát azonos időszak díjával számold|A következő hónap díját használd automatikusan|Az időszakok keverése hamis eltérést mutathat.
T|Kontrolling · bizonylatpárok|költségsor|Belső költségsorokhoz alátámasztást keresel.|Párosítás után ellenőrizd a sorszámot|A sikeres összekapcsolás kizárja a többszörözést|Egy költséghez több melléklet is tartozhat.
P|Logisztikai előrejelzés|szállítmány|A következő hónapra egyféle fuvar díját becsülöd.|Dokumentáld a volumenvárakozást|Csak a végösszeget őrizd meg|A darabszám feltételezése nélkül a becslés nehezen frissíthető.
K|Kivétellista pontossága|eltérés|A havi zárásnál a kivizsgálandó eltéréseket keresed.|Rögzítsd, mi számít érdemi eltérésnek|Utólag igazítsd a szabályt a teszteredményhez|A tesztmintára hangolt szabály új hónapban gyengébben működhet.`],
 ['ERP-folyamatok',55,`
T|SAP MM · rendelési tételek|rendelési sor|Árubeérkezést kapcsolsz rendelési sorhoz.|A rendelés számát és tételét együtt kezeld|A szállító neve azonosítja a sort|Egy szállítóhoz több rendelés is tartozhat.
T|SAP FI · egyeztetési kivonat|bizonylat|Két belső pénzügyi kivonatot párosítasz.|Egyeztesd a vállalatkódot és üzleti évet is|A sorszám minden évben globálisan egyedi|Azonos számtartomány több évben is előfordulhat.
P|SAP CO · belső teljesítmény|gépóra|Egy költséghely gépóráinak egyszerűsített díjmodelljét vizsgálod.|Külön mutasd az óraszámot és a tarifát|Minden többletórát díjemelésként mutass|Azonos tarifa mellett is nőhet az összeg.
F|ERP · törzsadatmigráció|anyag|Próbabetöltésben anyagtörzset viszel át.|Egyeztesd a betöltött és elutasított kulcsokat|A futás vége önmagában bizonyítja a teljességet|A befejezett futásból is maradhatnak ki tételek.`],
 ['Telekommunikáció',50,`
F|Hívásrekordok feldolgozása|hívásrekord|Egy fiktív szolgáltató napi kivonatot dolgoz fel.|Tartsd meg a forrásrekord egyedi kulcsát|Csak a hívás időtartamát használd azonosítóként|Két hívás időtartama azonos lehet.
P|Roaming · forgalmi modell|GB|Egyetlen díjzóna azonos tarifájú forgalmát vizsgálod.|Tartsd azonos egységben a forgalmat|Az MB és GB számértékét közvetlenül add össze|Összegzés előtt egységes mértékegységre van szükség.
K|Hálózati hibajegyek|hibajegy|A cél a valódi hálózati hibák felismerése.|A kivizsgálás záróokát is ellenőrizd|Az ügyfél első megfogalmazása mindig pontos ok|Azonos tünet mögött többféle ok állhat.
T|Díjcsomag és előfizetés|előfizetés|Aktív díjcsomagokat párosítasz előfizetésekhez.|Vizsgáld a párhuzamos érvényességet|Minden korábbi csomagot aktívnak tekints|A lezárt csomag már nem része az aktuális állománynak.`],
 ['Szoftvertervezés',35,`
F|Üzenetsor és feldolgozó|üzenet|A feldolgozó azonos méretű kötegeket vesz át.|A sikeres feldolgozást igazold vissza|Minden átvételt tekints kész feldolgozásnak|Az átvétel és az eredmény mentése között megszakadhat a munka.
P|Felhős kapacitás|példányóra|Egy belső modell csak futási díjjal számol.|Jelezd a modellből kihagyott tárolási díjat|A futási díj mindig a teljes számla|A külön elszámolt tárolás növelheti a végösszeget.
T|Elosztott nyomkövetés|kérés|Kérésekhez szolgáltatáshívásokat kapcsolsz.|Közös nyomkövetési azonosítót használj|Az időpont önmagában biztos kapcsolat|Párhuzamos kérések ugyanabban a pillanatban indulhatnak.`],
 ['AI-felügyelet',25,`
K|Minőségellenőrző modell|válasz|Egy belső ellenőr javítandó válaszokat jelöl.|Külön mérd a kihagyott és a téves jelzéseket|Csak a jelzések számát közöld|Az azonos jelzésszám mögött eltérő minőség állhat.
F|Adatleltár felülvizsgálata|adatmező|Egy mintaadatbázis mezőit csapatonként vizsgáljátok át.|Rögzíts célt és felelőst minden mezőhöz|Csak a táblanevet írd fel|Egy táblán belül eltérhet a mezők felhasználási célja.`]
 ];
 function exercises(kind,i,unit){
   const rows=[];
   const add=(name,question,value,formula,why)=>rows.push([name,question,value,formula,why]);
   let brief,names,challenge;
   if(kind==='K'){
     const a=40+i,b=5+i%6,c=7+i%4,d=60+i;
     brief='A mintában a helyes pozitív jelzés '+a+', a téves jelzés '+b+', a kihagyott pozitív '+c+', a helyes negatív '+d+'.';
     challenge=['Küszöbváltás költsége','Egy új küszöbbel hárommal több a téves jelzés, kettővel kevesebb a kihagyás. Egy téves jelzés 2, egy kihagyás 8 pont veszteség. Hány pontot takarítasz meg?',2*8-3*2,'A két elkerült kihagyás értékéből vond le a három új téves jelzés költségét.','A döntést a két hibatípus eltérő súlya befolyásolja.'];
     names=['Minta','Jelzés','Referencia','Mérés'];
     add('Mintanagyság','Hány elem volt a tesztben?',a+b+c+d,'Mind a négy cellát add össze.','A négy egymást kizáró kimenet lefedi a mintát.');
     add('Jelzési terhelés','Hány elemre jelzett a rendszer?',a+b,'Helyes és téves jelzések összege.','Az ellenőr munkáját a téves jelzések is növelik.');
     add('Referencia','Hány tényleges pozitív eset volt?',a+c,'Helyes pozitív + kihagyott pozitív.','A tényleges osztályt a referencia dönti el.');
     add('Csendes esetek','Hány elemre nem jelzett a modell?',c+d,'Kihagyott pozitív + helyes negatív.','A jelzés hiánya még nem bizonyít negatív esetet.');
     add('Negatív osztály','Hány tényleges negatív volt?',b+d,'Téves pozitív + helyes negatív.','A téves jelzés valódi negatívhoz tartozik.');
     add('Találatok','Hány helyes döntés született?',a+d,'A két helyes cella összege.','Az összesített pontosság számlálóját kaptad.');
     add('Hibák','Hány tévedés történt?',b+c,'Téves jelzések + kihagyások.','A két hibafajta hatása eltérhet.');
     add('Precision','Mekkora a precizitás egész százalékra kerekítve?',Math.round(100*a/(a+b)),'100 × helyes pozitív / összes jelzés.','A jelzett elemek között mérjük a találati arányt.');
     add('Recall','Mekkora a visszahívás egész százalékra kerekítve?',Math.round(100*a/(a+c)),'100 × helyes pozitív / tényleges pozitív.','A kihagyások rontják ezt a mutatót.');
     add('Téves jelzés ára','Mennyi a hibapont, ha a téves jelzés 2, a kihagyás 5 pont?',2*b+5*c,'2 × téves jelzés + 5 × kihagyás.','A súlyozás megjeleníti az eltérő következményeket.');
     add('Küszöbváltás','Három kihagyást megtalálunk, de két új téves jelzés lesz. Hány hiba marad?',b+c-1,'Korábbi hibák − 3 + 2.','A küszöb egyszerre hathat mindkét hibára.');
     add('Ellenőrzési keret','Az összes jelzést és további 10 jelöletlen esetet vizsgálsz. Hány ellenőrzés kell?',a+b+10,'Jelzések + 10.','A kiegészítő minta segíthet feltárni kihagyásokat.');
     add('Szükséges javítás','Hány kihagyást kell kijavítani, hogy legfeljebb kettő maradjon?',c-2,'Jelenlegi kihagyások − 2.','Ez a minimális javítás új hibák nélkül.');
   }else if(kind==='F'){
     const n=i<=40?103+i*10:100+i*10+1+(i*7)%9,b=10,q=Math.ceil(n/b),r=2+i%5;
     brief='A bemenet '+n+' '+unit+'. Egy köteg legfeljebb 10 elemet tartalmaz, egy futás 3 másodperc. Az első körben '+r+' elem hibás.';
     challenge=['Határidő','Az első körre 9 másodperc van. Hány egyforma feldolgozó kell legalább, ha egyszerre indulnak és nincs többletidő?',Math.ceil(q/3),'Egy feldolgozó három köteget végez el. A kötegszám harmadát kerekítsd felfelé.','A negyedik köteg már csak új feldolgozón fér bele a határidőbe.'];
     names=['Forrás','Köteg','Ellenőrzés','Kimenet'];
     add('Teljes kötegek','Hány teljes köteg tölthető meg?',Math.floor(n/b),'Az elemszám tizedének egész része.','A töredék külön kérésbe kerül.');
     add('Maradék','Hány elemet kap az utolsó köteg?',n%b,'Tízzel osztás maradéka.','A maradék nem veszhet el.');
     add('Kérésszám','Hány köteg kell összesen?',q,'Az elemszám tizedét felfelé kerekítsd.','Részben üres köteg is igényel egy futást.');
     add('Kihasználatlan hely','Hány szabad hely marad összesen?',q*b-n,'Teljes kapacitás − bemenet.','A kihasználatlan kapacitás a töredékben van.');
     add('Sorosan','Hány másodpercig tart az első kör egymás után?',3*q,'Kötegszám × 3.','Sorban a futási idők összeadódnak.');
     add('Párhuzamosan','Két egyforma feldolgozóval, többletidő nélkül hány másodperc a minimum?',3*Math.ceil(q/2),'A kötegszám felét felfelé kerekítve szorozd hárommal.','A lassabban végző ág határozza meg az összidőt.');
     add('Elfogadott elemek','Hány elem sikeres elsőre?',n-r,'Bemenet − hibás rekordok.','Minden rekordnak egy kimenetet adunk.');
     add('Újrapróbálás','Csak a hibás elemeket ismétled egyszer. Hány elemfeldolgozás történt összesen?',n+r,'Eredeti mennyiség + ismételt tételek.','Az egyedi elemek és a kísérletek száma eltér.');
     add('Javítás','A hibások közül kettő javult. Hány maradt hibás?',r-2,'Hibás elemek − 2.','Az újrapróbálás önmagában nem jelent sikert.');
     add('Futási díj','Az első körben kötegenként 4 pont a díj. Mennyi a költség?',4*q,'Összes köteg × 4.','A részleges köteg is fizetős.');
     add('Nagyobb csomag','Hány köteg kell 20 elemnyi kapacitással?',Math.ceil(n/20),'Bemenet / 20, felfelé kerekítve.','A kapacitás növelése csökkentheti a hívásszámot.');
     add('Megszakítás','Három teljes köteg után állt meg a folyamat. Hány elem vár még első próbára?',n-30,'Bemenet − 3 × 10.','A feldolgozott elemeket levonjuk a sorból.');
     add('Időkeret','Hány másodpercet takarít meg két feldolgozó a soroshoz képest?',3*Math.floor(q/2),'Soros idő − párhuzamos idő.','A páratlan utolsó köteg mellett a másik feldolgozó vár.');
   }else if(kind==='T'){
     const n=75+i*3,b=3+i%7,c=9+i%5,a=n-b-c;
     brief='A bal táblában '+n+' egyedi kulcs van. Közülük '+b+' pár nélkül marad, '+c+' kulcshoz két jobb oldali sor tartozik, a többihez egy. Más jobb oldali sor nincs.';
     challenge=['Dupla elszámolás','A bal tábla minden sora 25 pontot ér. LEFT JOIN után összeadod a bal oldali értékeket. Hány ponttal lesz túl magas az összeg?',25*c,'Minden kettős találat egy további 25 pontos sort ad.','Az összesítés előtt vond össze a jobb oldalt kulcsonként.'];
     names=['Kulcs','Bal tábla','Jobb tábla','Illesztés'];
     add('Egyedi párok','Hány bal kulcshoz van pontosan egy találat?',a,'Összes − páratlanul maradt − kettős.','Az egyszeres kapcsolatok külön csoportot alkotnak.');
     add('Lefedettség','Hány bal kulcsnak van legalább egy párja?',n-b,'Összes − hiányzó.','A két találat is csak egy kulcsot fed le.');
     add('Többszörös párok','Hány jobb oldali sor jut a kettős kulcsokra?',2*c,'Kettős kulcsok × 2.','A két találat két külön sort eredményez.');
     add('INNER JOIN','Hány sort ad a belső illesztés?',a+2*c,'Egyszeresek + 2 × kettősök.','A pár nélküli bal sorok kiesnek.');
     add('LEFT JOIN','Hány sort ad a bal külső illesztés?',n+c,'Bal sorok + kettős kulcsonként egy többlet.','A hiányzó párhoz is megmarad egy sor.');
     add('NULL ellenőrzés','A LEFT JOIN után hány sorban hiányzik a jobb kulcs?',b,'A pár nélkül maradt bal kulcsokat számold.','A kapcsolómező találat esetén mindig kitöltött.');
     add('DISTINCT','Hány egyedi bal kulcs marad a LEFT JOIN után?',n,'A bal kulcsokat egyszer számold.','A külső illesztés minden bal sort megtart.');
     add('Túlbecslés','A LEFT JOIN után minden sor 5 pontot ér. Mennyi a többlet az eredeti bal táblához képest?',5*c,'Többletsorok × 5.','A bal oldali érték megismétlődik.');
     add('Előzetes csoportosítás','A jobb oldalt kulcsonként összevonod. Hány jobb sor lesz?',n-b,'Találattal rendelkező kulcsok száma.','A csoportosítás egy sort hagy kulcsonként.');
     add('Kivétellista','Hány bal kulcs sérti a pontosan egy pár feltételt?',b+c,'Hiányos + kettős kulcsok.','Mindkét eltérés vizsgálatot igényel.');
     add('Pótlás','Két hiányzó kulcshoz egy-egy sort adsz. Hány bal kulcs marad pár nélkül?',b-2,'Hiányzó kulcsok − 2.','A pótlás a többszörös kapcsolatokat nem javítja.');
     add('Jobb oldali tisztítás','Minden kettős kulcsból egy pár marad. Hány sort vontál össze a másikba?',c,'A kettős kulcsok mindegyikénél egy többletsor van.','Az összevonási szabályt az adatok jelentése határozza meg.');
     add('Mintavétel','Minden kivételes bal kulcsot és öt szabályosat átnézel. Hány kulcs a minta?',b+c+5,'Hiányos + kettős + 5.','A szabályosnak látszó kulcsok is ellenőrizhetők.');
   }else{
     const n=50+i*2,p=10+i%6,m=n+(i<=40?5:1+i%11),t=p+(i<=40?2:1+i%7);
     brief='Terv: '+n+' '+unit+', egységenként '+p+' pont. Tény: '+m+' '+unit+', egységenként '+t+' pont. Fix költség nincs.';
     challenge=['Ajánlatváltás','Az új ajánlat a tényleges egységdíjnál 2 ponttal olcsóbb, egyszeri díja 70 pont. A tényleges mennyiségnél hány pontot spórolsz?',2*m-70,'A tényleges mennyiség kétszereséből vond le a belépési díjat.','35 egységnél a két ajánlat éppen egyenértékű.'];
     names=['Terv','Mennyiség','Díj','Tény'];
     add('Tervérték','Mekkora a tervezett összeg?',n*p,'Tervmennyiség × tervdíj.','Az eredeti terv az összehasonlítás alapja.');
     add('Tényérték','Mekkora a tényleges összeg?',m*t,'Ténymennyiség × ténydíj.','Mindkét tényezőt a megvalósult értéken vesszük.');
     add('Eltérés','Mennyivel haladja meg a tény a tervet?',m*t-n*p,'Tényösszeg − tervösszeg.','Pozitív érték itt költségtöbbletet mutat.');
     add('Rugalmas terv','Mennyi a tényleges mennyiség tervdíjon?',m*p,'Ténymennyiség × tervdíj.','A köztes érték szétválasztja a két hatást.');
     add('Volumenhatás','Mekkora a volumenhatás tervdíjon?',(m-n)*p,'Mennyiségváltozás × tervdíj.','A díjat változatlanul hagytuk.');
     add('Díjhatás','Mekkora a díjhatás ténymennyiségen?',(t-p)*m,'Díjváltozás × ténymennyiség.','Ezzel a bontással a kölcsönhatás a díjhatásba kerül.');
     add('Kölcsönhatás','Mekkora a két változás szorzata?',(m-n)*(t-p),'Mennyiségváltozás × díjváltozás.','Mindkét hatást tervértéken mérve ez még hiányozna.');
     add('Alternatív bontás','Mekkora a díjhatás tervmennyiségen?',(t-p)*n,'Díjváltozás × tervmennyiség.','A fennmaradó volumenhatást ekkor ténydíjon mérd.');
     add('Fordított sorrend','Mekkora a volumenhatás ténydíjon?',(m-n)*t,'Mennyiségváltozás × ténydíj.','A sorrend a részeket módosítja, a teljes eltérést nem.');
     add('Keret','Hány egész egység fér a tervösszegbe ténydíjon?',Math.floor(n*p/t),'Tervösszeg / ténydíj, lefelé kerekítve.','A felfelé kerekítés túlléphetné a keretet.');
     add('Érzékenység','Mennyi lenne a tényleges költség eggyel alacsonyabb egységdíj mellett?',m*(t-1),'Ténymennyiség × (ténydíj − 1).','Minden egyes egységen egy pontot takarítasz meg.');
     add('Stresszteszt','Három további egység ténydíjon mennyi többletet jelent?',3*t,'3 × ténydíj.','A számítás állandó egységdíjat feltételez.');
     add('Előrejelzés','Két azonos tényidőszak és egy tervidőszak együtt hány pont?',2*m*t+n*p,'2 × tényösszeg + tervösszeg.','Az előrejelzés feltételes, a harmadik időszak még változhat.');
   }
   return {brief,names,rows,challenge};
 }
 // Az alternatív minták csak a tudáspróba megnyitásakor készülnek el.
 AK.practice=new Map();
 let serial=0;
 for(const [area,size,source] of catalog){
   const lines=source.trim().split('\n'),path=[];
   lines.forEach((line,j)=>{
     const [kind,cim,unit,story,right,wrong,reason]=line.split('|');
     const i=++serial,id='muhely-'+i;
     path.push(id);
     const {brief,names,rows,challenge}=exercises(kind,i,unit);
     const count=Math.floor(size/lines.length)+(j<size%lines.length?1:0);
     const base=[['Alapdöntés','Melyik megoldást választanád?',right,'Gondold végig, mit kell igazolni az eredményhez.',reason],...rows];
     const leckek=base.slice(0,count).concat([challenge]).map(([title,question,value,formula,why],index)=>{
       const o=index?story+' '+brief:story;
       const k=cim+' · '+(index?brief+' ':'')+question;
       const step=1+(i+index)%4;
       const v=index?[value,value+step,value>=step?value-step:value+step+2].map(String):[right,wrong];
       const mod=index?({K:'split',T:'split',P:'layers',F:'flow'})[kind]:'hub';
       const n=(index?names:['Döntés','Forrás','Szabály','Indok']).map((name,p)=>['abcd'[p],name,'',['u','a','t','s'][p]]);
       const e=mod==='split'?[['a','b'],['a','c'],['b','d'],['c','d']]:mod==='hub'?[['a','b'],['a','c'],['a','d']]:[['a','b'],['b','c'],['c','d']];
       const s=[{c:'Kiindulás',t:story,on:['a']},
         {c:n[1][1],t:index?brief:question,on:['a','b'],go:[['a','b',unit]]},
         {c:n[2][1],t:index?question:formula,on:[e[1][0],'c'],go:[[...e[1],title]]},
         {c:'Levezetés',t:(index?formula+' ':'')+'Megoldás: '+value+'.',on:['d',...e.slice(2).map(pair=>pair[0])],go:e.slice(2).map(pair=>[...pair,n.find(node=>node[0]===pair[0])[1]])},
         {c:'Értelmezés',t:why,on:['d']}];
       return {id:'eset-'+(index+1),cim:cim+' · '+title,o,mod,n,e,s,r:[formula,why],q:{k,v,h:0,m:formula+' '+why}};
     });
     AK.practice.set(id,(index,variant)=>{
       const sample=exercises(kind,i+40*(variant+1)+index*80,unit);
       const [,prompt,answer,method,hint]=sample.rows[(index+variant*3)%sample.rows.length];
       const delta=1+(i+variant)%5;
       const options=[answer];
       for(const gap of [1,delta,2,3,4,5])for(const direction of [1,-1]){
         const candidate=answer+gap*direction;
         if(candidate>=0&&(!prompt.includes('százalék')||candidate<=100)&&!options.includes(candidate))options.push(candidate);
       }
       return {k:cim+' · '+sample.brief+' '+prompt,
         v:options.slice(0,4).map(String),h:0,m:method+' '+hint};
     });
     AK.add({id,cim,szin:'sapphire',leiras:story,leckek});
   });
   AK.utak.push({id:'sor-'+serial,cim:area,leiras:'Vállalati számolóműhely · '+(size+lines.length)+' döntési és számítási gyakorlat fiktív adatokkal.',k:path});
 }
})();
