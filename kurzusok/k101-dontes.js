'use strict';
// Egy sor egy önálló eset. A sorrend a mentett azonosítók miatt rögzített.
// Cím | helyzet és kérdés | megoldás | tévút | magyarázat
(()=>{
const cases=`
#prompt|Utasítások próbája|brief|Feladat
Célközönség|Ugyanazt a hibajegyet kapja a fejlesztő és az igazgató. Mit kérsz az igazgatói változatba?|Üzleti hatást|Nyers hívási vermet|Az igazgató az érintett ügyfelek száma és a helyreállítás ideje alapján dönt. A hívási verem a hibakereséshez kell.
Hiányzó mező|A levél nem tartalmaz határidőt. Mit írjon a kivonat a határidő rovatba?|Nincs megadva|Mai dátum|A hiány külön érték. A kitalált dátum téves feladatot indíthat a naptárban.
Gépi átvétel|Egy program pontosan három mezőt olvas. Hogyan teszteled a választ?|Sémaellenőrzéssel|Szószámlálással|A mezőnév, a típus és a kötelező érték külön vizsgálható. A rövid válasz is lehet hibás szerkezetű.
Példák torzítása|Minden mintalevél panasz. Mit adj hozzá a levélosztályozó utasításhoz?|Érdeklődő levelet|Még egy panaszt|Az eltérő címkéjű minta megmutatja, hol húzódik a két kategória határa.
Tömörítés ára|A rövidített jelentésből eltűnt az összeg mértékegysége. Mi javít ezen?|Kötelező egység|Kevesebb szó|Az összeghez tartozó egységet tedd a kimeneti szerződés részévé. Ezután külön is ellenőrizd.
Utasítások ütközése|Egyszerre kérnek egy mondatot és ötsoros táblát. Mi az első teendő?|Prioritás tisztázása|Újrafuttatás|A két forma egyszerre nem teljesíthető. Rögzítsd, melyik felhasználó melyik kimenetet kapja.
#forras|Tényellenőrző szerkesztőség|evidence|Állítás
Díjcsomag időgépe|A kérdés a júniusi díjról szól, a honlap már a júliusit mutatja. Mit idézel?|Júniusi díjtáblát|Aktuális nyitólapot|Az érvényességi idő alapján válassz verziót. A letöltés napja ettől eltérhet.
Másolt hír|Három cikk ugyanarra a közleményre hivatkozik. Hány független eredeti forrás látszik?|Egy|Három|Kövesd vissza a hivatkozásokat az eredetükig. Az ismétlések nem adnak külön bizonyítékot.
Pontos idézet|A kivonat szerint minden ügyfél érintett, a forrás csak lakossági ügyfeleket említ. Mi a teendő?|Szűkítsd az állítást|Hagyd változatlanul|A lakossági kör részhalmaz. Az üzleti ügyfelekről ebből a szövegből nem lehet következtetni.
Együttmozgás|Egy kampány idején csökkent a lemondás. Mit igazol önmagában az idősor?|Időbeli együttjárást|Bizonyított hatást|Más változás is bekövetkezhetett. A hatás becsléséhez összehasonlítási alap kell.
Ábra lábjegyzete|A grafikon növekedést jelez, de az egyik év csak kilenc hónap. Mit hasonlíts össze?|Azonos hónapokat|A teljes oszlopokat|Az azonos időablak kiküszöböli a megfigyelési hossz különbségét. A módszerváltást még ellenőrizni kell.
Kerekített százalék|Három kategória egyenként egyharmad. Egész százalékra kerekítve miért 99 az összeg?|Kerekítés miatt|Hiányzó kategória miatt|A három 33 százalék összege 99. Az eredeti törtekből számított teljes arány pontosan egy.
Bizonytalan adat|Két azonos időpontú, eltérő számhoz nincs módszertan. Mit közölsz?|Az eltérést jelzem|Biztos átlagot|Az átlag olyan kombinációt adhat, amelyet egyik forrás sem mért. Előbb a definíciókat kell egyeztetni.
#excel|Excel-adatmentés|pipeline|Import
Vezető nullák|A 00317 ügyfélkód 317-re változik. Milyen típussal olvasd újra az eredeti fájlt?|Szöveg|Egész szám|Az azonosítón nem végzünk összeadást. A szöveges import megtartja a vezető nullákat.
Tizedesvessző|A 12,50 értéket az import két oszlopra bontja. Mit ellenőrzöl először?|Mezőhatárolót|Betűméretet|A tizedesjel és az elválasztó ütközhet. Ellenőrizd az idézőjeleket és a területi beállítást is.
Dátumcsapda|A 03/04/2026 kétféleképp értelmezhető. Mit kérsz az adatgazdától?|Forrásformátumot|Növekvő rendezést|A sorrend önmagában nem dönti el, hogy március negyedikéről vagy április harmadikáról van szó.
Szóköz a kulcsban|Két azonosnak látszó kulcs közül az egyik hosszabb. Mit vizsgálsz?|Rejtett karaktert|Cellaszínt|A nem törhető szóköz is karakter. Az eredeti mező mellett hozz létre tisztított kulcsot.
Nulla vagy üres|Egy telephely nem küldött mérési adatot. Mit kapjon a fogyasztás mező?|Hiányjelölést|Nullát|A nulla ténylegesen mért értéket állítana. Jelöld külön a hiány okát és a lefedettséget.
Változó fejlécek|A havi fájlban az összeg oszlopa előrébb került. Mivel azonosítsd?|Ellenőrzött névvel|Fix sorszámmal|A név szerinti leképezés átrendezés után is működik. A hiányzó vagy ismételt neveknél állítsd le az importot.
#query|Power Query műveleti sorrend|join|Táblák
Új hónap|A januári és februári táblák oszlopai megegyeznek. Hogyan kapsz hosszabb tranzakciólistát?|Sorok hozzáfűzése|Oszlopok illesztése|A hozzáfűzés egymás alá helyezi a sorokat. Ellenőrizd, hogy a két hónap nem fed át.
Terméknév pótlása|A tényekben csak cikkszám van. A névtár egyedi. Melyik művelet hozza be a nevet?|Kulcsos egyesítés|Sorok megfordítása|A cikkszám kapcsolja össze a két táblát. Bal oldali illesztéssel a név nélküli tételek is megmaradnak.
Hónapok oszlopokban|A tizenkét havi összeg külön oszlopban áll. Hogyan lesz hónap és érték mező?|Oszlopok sorokká|Sorok törlése|A visszaforgatás az oszlopneveket egyetlen hónapmezőbe teszi. Így idő szerint is lehet csoportosítani.
Összegzés szintje|Ügyfelenként egy sort kérnek. A nyers táblában több számla van. Mire csoportosítasz?|Ügyfélkulcsra|Számlaszámra|A csoport kulcsa adja az eredmény szemcsézettségét. A számlaszám túl részletes maradna.
Hibás konverzió|Egy összeg helyén kérdőjel áll. Hogyan marad ellenőrizhető az eltérés?|Kivételtáblával|Sor néma törlésével|Őrizd meg a sor azonosítóját és a nyers értéket. A visszautasított tételek darabszámát egyeztesd.
Összesítő sor|A forrás végén a részleteken túl végösszeg is van. Mit tegyél összeadás előtt?|Különítsd el|Számold bele|A végösszeg kontrollérték. A részletekkel együtt összeadva kétszer szerepelne ugyanaz a forgalom.
Frissítési próba|Az átalakítás egyszer sikerült. Mi teszteli a következő havi működést?|Új mintafájl|Azonos képernyőkép|Az új fájlban legyen plusz oszlop és hiányzó érték is. Így a séma változására adott reakció is látszik.
#python-lista|Python adatsorok|stack|Lista
Első elem|A lista [7, 9, 4]. Mi az érték a 0 indexen?|7|9|A Python lista indexelése nullával indul. A második érték indexe egy.
Negatív index|A lista [3, 5, 8]. Mit ad a −1 index?|8|3|A negatív index a végétől számol. Üres listán nincs utolsó elem.
Szelet határa|A lista [2, 4, 6, 8]. Hány elemet tartalmaz az [1:3] szelet?|2|3|Az 1 és 2 index kerül be. A felső határ már kívül esik a szeleten.
Közös lista|Az a lista üres, b = a, majd b.append(4) fut. Hány elemű az a?|1|0|A két név ugyanarra a listára mutat. Az append ezt az objektumot módosítja.
Összegző ciklus|A 2, 3 és 6 közül csak a párosakat adod össze. Mi az eredmény?|8|11|A maradékos osztás szűrője a páratlan hármast kihagyja.
Verem visszavonása|Sorban A, B és C került a listába. Mit vesz ki a paraméter nélküli pop()?|C|A|Alapértelmezésben az utolsó elemet távolítja el és adja vissza. Ezért alkalmas egy visszavonási lépésre.
#python-fajl|Python riportautomatizálás|sequence|Futás
Ékezetes export|A partner UTF-8 fájlt kér. Mi rögzíti a karakterkódolást íráskor?|encoding paraméter|Oszloprendezés|A kódolást a fájl megnyitásakor állítsd be. Ékezetes mintával olvasd vissza az eredményt.
Vessző a névben|A cégnév idézőjelek között vesszőt tartalmaz. Mivel olvasd a CSV-t?|CSV-olvasóval|Egyszerű split-tel|A CSV-olvasó a mezőhatárolót az idézőjelek figyelembevételével értelmezi.
Biztos lezárás|Hogyan záródik le a fájl akkor is, ha a feldolgozás kivétellel megszakad?|with blokkal|A ciklus végén kézzel|A fájl kontextuskezelője kilépéskor lezárja az erőforrást. A kivétel ettől még továbbterjedhet.
Időzített útvonal|Kézzel fut a szkript, ütemezve nem találja a bemenetet. Mit vizsgálj?|Munkakönyvtárat|Lista hosszát|A relatív elérési út a futtatás helyétől függ. Használj ismert alapkönyvtárat.
Ismételt futás|Kétszer indult el a napi betöltés. Mi segít kiszűrni a másodikat?|Stabil tételkulcs|Új véletlen szám|Az azonos üzleti művelethez azonos kulcs tartozzon. A már kezelt kulcsokat együtt tárold az eredménnyel.
Félkész kimenet|Az olvasó munka közben nyitja meg a riportot. Mi csökkenti a töredékes fájl esélyét?|Ideiglenes fájl|Soronkénti publikálás|Előbb külön fájlba írj és ellenőrizz. Azonos fájlrendszeren használj támogatott atomi cserét.
Hibák összegzése|Száz fájlból három nem olvasható. Milyen státuszt adj a futásnak?|Részleges eredmény|Teljes siker|A három fájl nevét és a hiba okát rögzítsd. A hiányos riportot ne jelöld teljesnek.
#bi|BI-mutatók próbája|star|Mutató
Súlyozott arány|Egy bolt 1/2, egy másik 9/10 vásárlót szolgált ki. Mi a közös arány?|10/12|70%|Add össze a számlálókat és a nevezőket külön. A két százalék egyszerű átlaga egyforma súlyt adna eltérő méretű boltoknak.
Havi készlet|Január végén 40, február végén 35 darab van. Mennyi a februári zárókészlet?|35 darab|75 darab|A készlet időpontra vonatkozik. A két állapot összeadásából nem lesz időszak végi állomány.
Egyedi ügyfelek|Hétfőn A és B, kedden B és C vásárolt. Hány különböző ügyfél volt?|3|4|A B ügyfél mindkét napon szerepel. Az egész időszak kulcsain kell egyediséget számolni.
Szűrés hatása|A régiós szűrő után is országos részesedést kérnek. Melyik érték maradjon országos?|A nevező|A számláló|A kiválasztott régió forgalmát oszd az összes régió forgalmával. Az időszak mindkét oldalon maradjon azonos.
Nulla bázis|Tavaly nulla, idén húsz megrendelés érkezett. Mi közölhető biztosan?|Plusz húsz darab|Plusz száz százalék|Nullával nem lehet osztani. Az abszolút változás értelmezhető.
Későn érkező adat|Az esti dashboard csak délig tartalmaz adatot. Mit kell látnia az olvasónak?|Adatok időhatárát|Csak a mai dátumot|A megnyitás ideje és a legutolsó feldolgozott esemény ideje eltérhet.
#diagram|Vezetői adatvizualizáció|compare|Ábra
Nullpont|Két oszlop 98 és 100 egység. Mi őrzi meg a hosszok arányát?|Nulláról induló skála|97-ről induló skála|Az oszlop hosszát olvassuk le. A levágott alap felnagyítja a kis eltérést.
Sok kategória|Húsz termék sorrendje a kérdés. Melyik ábra olvashatóbb?|Rendezett sávok|Húsz körcikk|Az azonos alapvonal megkönnyíti a közeli értékek összehasonlítását. A hosszú nevek vízszintesen maradhatnak.
Szezonális minta|Három év azonos hónapjait veted össze. Mi legyen a közös tengely?|Hónap|Ügyfélazonosító|Januártól decemberig igazítsd egymáshoz az éveket. Az év külön adatsor lehet.
Színtévesztés|A státuszt csak piros és zöld jelzi. Mi segít szín nélkül is?|Ikon és felirat|Erősebb telítettség|A jelentést az alak vagy a szöveg önmagában is hordozza. Szürkeárnyalatos nézetben ellenőrizd.
Bizonytalansági sáv|A modell középértéket és alsó-felső határt ad. Mit rajzolj a vonal köré?|Jelölt intervallumot|Dekoratív árnyékot|A határokhoz tartozó jelentést és szintet írd le. A sáv így értelmezhető a döntéshez.
Kimaradt mérés|Szerdán leállt a mérő. Mit mutass az idősoron becslés nélkül?|Megszakított vonalat|Nullára esést|A hiányzó mérés nem mérhető nulla. A megszakítás megőrzi ezt a különbséget.
Közös lépték|Két régió kisméretű ábráin az értékeket közvetlenül hasonlítják össze. Mi legyen azonos?|Tengelyhatárok|A maximum helye|Közös léptéknél azonos magasság azonos mennyiséget jelent.
#terv|Controlling eltéréshíd|bridge|Költség
Árhatás|A tény 40 darab, az egységár 5-ről 7-re nőtt. Mennyi az árhatás ténymennyiségen?|80|2|Az egységenkénti 2 többlet mind a 40 darabon megjelenik.
Volumenhatás terváron|A terv 50, a tény 44 darab. A tervár 3. Mennyi a volumenhatás terváron?|−18|18|A tényből vond le a tervet. A hat darabos csökkenés hárommal szorozva mínusz tizennyolc.
Fix díj|A szerződés havonta 80 egység átalányt ír elő. Fele annyi használat mellett mekkora az átalány?|80|40|A fix rész a megadott időszakra jár. Csak a használatarányos elem változna.
Egy lezárt ügy költsége|120 egység költséghez 30 lezárt ügy tartozik. Mennyi jut egy ügyre?|4|90|Az azonos időszak teljes költségét oszd el a lezárt ügyek számával.
Maradék a hídban|A teljes növekmény 50, az árhatás 18, a volumenhatás 25. Mennyi maradt magyarázat nélkül?|7|43|A két nevesített hatás együtt 43. A fennmaradó hét egységet külön egyeztesd.
Százalékpont|A hibaarány 8 százalékról 6 százalékra esett. Hány százalékpont a csökkenés?|2|25|A két arány különbsége két százalékpont. A kiinduló értékhez viszonyított csökkenés 25 százalék.
#becsles|Előrejelzés visszamérése|timeline|Idősor
Gördülő átlag|Az utolsó három hónap 6, 9 és 15. Mi a háromhavi egyszerű átlag?|10|15|A három érték összege 30. Egyenlő súlyozásnál hárommal osztunk.
Utolsó érték modell|Áprilisban 42, májusban 39 ügy volt. Mit jósol júniusra az utolsó érték szabálya?|39|42|A legfrissebb ismert állapotot viszi tovább. Ez egyszerű viszonyítási alap.
Időrendi teszt|Decemberre készítesz október végi előrejelzést. Melyik adat maradjon ki a bemenetből?|Novemberi tény|Szeptemberi tény|A novemberi tény október végén még ismeretlen. Használata túl kedvező tesztet adna.
A túlbecslés előjele|A tény 86, a becslés 90. Mennyi a tény mínusz becslés?|−4|4|A negatív különbség ebben a definícióban túlbecslést jelez.
Két becslés átlagos abszolút hibája|Két előjeles hiba −6 és 2. Mennyi a MAE?|4|−2|Az abszolút értékek 6 és 2. Átlaguk négy, így az ellentétes irányok nem oltják ki egymást.
Nulla tényleges érték|Egy hónapban egyetlen rendelés sem volt. Melyik hibamérték marad értelmezhető erre a hónapra?|Abszolút hiba|Szokásos MAPE|A százalékos hiba nevezője nulla lenne. Az abszolút eltéréshez nincs szükség osztásra.
Éves szezon|Minden decemberben kiugró a forgalom. Melyik az éves szezonális naiv decemberi becslés?|Tavaly december|Idei november|Az éves ciklus azonos helyén álló megfigyelés adja az alapot.
#rendeles|Belső rendelések gyakorlata|bridge|Elszámolás
Kampány költsége|Egyetlen kampány költését több szervezetben kell elkülöníteni. Mi fogja össze a tételeket?|Közös kampánykulcs|Könyvelő neve|A kampányhoz rendelt belső rendelés az érintett költségeket közös elemzési pontra gyűjtheti.
Fogadó arányok|A példában 200 pontból 60 százalékot A kap, a maradékot B. Mennyi B része?|80|120|A kap 120 pontot. A teljes összegből kivonva nyolcvan marad.
Nyitott vállalás|Egy 70 pontos megrendelésből még semmit sem teljesítettek. Melyik oszlopba tedd a példában?|Nyitott vállalás|Kifizetett tény|A rendelés jövőbeli felhasználást jelez. A tényleges teljesítést és a kifizetést külön esemény igazolja.
Keret maradványa|A belső szabály a 300-as keretből a 180 tényt és a 40 nyitott vállalást is levonja. Mi marad?|80|120|A két különálló felhasználás együtt 220. Ellenőrizd, hogy a teljesült rész már kikerült a vállalásokból.
Átvezetés|A és B költséghely között 25 pontot átsorolsz. Mennyivel nő az együttes költség?|0|25|Az egyik oldal csökkenése a másik oldal növekedése. Az összeg változatlan.
Lezárási lista|Egy rendelésen még függő tétel van. Mi legyen az első lépés a végleges lezárás előtt?|Tétel egyeztetése|Maradvány elrejtése|Keresd meg a tétel gazdáját és bizonylatát. A státuszváltás előtt dokumentáld a rendezést.
#szamla|Számlaegyeztető iroda|join|Bizonylat
Azonos számlaszám|Két szállító is kiállította az A12 számlát. Mivel kezdd az egyezés vizsgálatát?|Szállító és számlaszám|Csak számlaszám|A számozás szállítónként ismétlődhet. Ellenőrizd az évet és az összeget is.
Részszállítás és számlázás|100 egységből 70 érkezett, 90 szerepel a számlán. Mennyi a jelenleg nem igazolt mennyiség?|20|30|A számlázott és az átvett mennyiség különbségét keresed. A rendelésből még hiányzó 30 más kérdés.
Egységátváltás|Három karton érkezett, kartononként tizenkét darabbal. Hány darabbal egyeztesd a számlát?|36|15|A kartonszámot szorozd a csomagmérettel. Az összehasonlítás azonos mértékegységet igényel.
Jóváírás|Egy 95 pontos számlához 15 pontos jóváírás érkezik. Mennyi a fennmaradó összeg?|80|110|A jóváírás csökkenti a követelést. Az eredeti bizonylathoz kapcsolva kezeld.
A tűréshatár széle|A belső szabály legfeljebb 2 pont eltérést enged. A különbség pontosan 2. Belefér?|Igen|Nem|A legfeljebb szó az egyenlőséget is tartalmazza. A hárompontos eset már kivétel lenne.
Devizák keverése|A két összeg pénzneme különbözik. Mit rögzíts az összesítéshez?|Átváltási szabályt|Azonos tizedesszámot|A célpénznem, az árfolyam forrása és az árfolyamnap együtt teszi megismételhetővé az átváltást.
Párosítatlan sor|A számla beérkezett, a rendelésazonosító hiányzik. Mi őrzi meg a nyomot?|Kivétellista|Belső illesztés önmagában|A kizárólag egyező sorokra épülő riportból a hiány eltűnne. A nyitott tételeket külön add át.
#telco|Telekom forgalom és díjazás|pipeline|Forgalom
Tört perc|A díjcsomag minden megkezdett percet számít. Hány perc egy 61 másodperces hívás?|2|1|Az első hatvan másodperc után új perc indul. A számlázási egységet a díjszabás határozza meg.
Közös adatkeret|Egy 10 GB-os keretből két készülék 3 és 4 GB-ot használt. Mi maradt?|3 GB|7 GB|A hét gigabájt a közös fogyasztás. A keretből ezt egyszer kell levonni.
Napi záróhatár|Egy esemény éjfél előtt történt, másnap érkezett be. Eseményidő szerinti riportban hová tartozik?|Az előző naphoz|Az érkezés napjához|A végleges napi kimutatáshoz kezeld a késő adatokat, például újraszámolási ablakkal.
Csomagváltás|A díj délben változik. Melyik mező kell a délelőtti hívás besorolásához?|Esemény időpontja|Riport neve|A díjszabás érvényességi intervallumát a hívás idejével vesd össze a példában.
Ismételt rekord|Két azonos hosszú hívás eltérő eseményazonosítóval érkezik. Elég az időtartam a törléshez?|Nem|Igen|Külön hívásoknak lehet azonos a hosszuk. A forrás által garantált eseménykulcsot vizsgáld.
Kedvezmények sorrendje|100 pontból előbb 20 pontot, majd a maradék 10 százalékát vonják le. Mi a végeredmény?|72|70|A második kedvezmény alapja 80. Ebből nyolcat kell levonni.
#ugyfel|Ügyfélszolgálati sorok|brief|Ügyek
Sor eleje|Érkezési sorrendben A, B és C vár, prioritás nincs. Ki következik FIFO esetén?|A|C|A legrégebben érkezett ügyet veszik elő. A legújabb a sor végére kerül.
Műszakváltás|A nyitó sor 12 ügy. Érkezik 9 és lezárnak 14 ügyet. Mi marad?|7|5|A nyitóállományhoz add a beérkezést, majd vond le a lezárásokat.
Első reakció|09:10-kor nyílik a jegy, 09:25-kor jön az első válasz, 10:00-kor a megoldás. Mennyi a reakcióidő?|15 perc|50 perc|Az első válaszig eltelt időt mérjük. A teljes megoldás ideje ettől eltér.
Újranyitás|Egy lezárt jegyet kétszer újranyitnak azonos azonosítóval. Hány egyedi jegy ez?|1|3|A státuszváltozások események. Az egyedi ügyek számlálásához a jegykulcsot használd.
Kapacitástöbblet|Óránként 11 új ügy érkezik és 14 zárható le. Hány óráig tart 9 korábbi ügy ledolgozása állandó ütemmel?|3|1|A nettó kapacitás óránként három ügy. Kilencet három óra alatt lehet ledolgozni.
Medián várakozás|Az öt várakozási idő 1, 2, 3, 4 és 90 perc. Mi a medián?|3 perc|20 perc|A rendezett lista középső eleme három. A szélső érték az átlagot sokkal erősebben emeli.
Szolgáltatási cél|Húsz jegyből tizennyolc időben lezárult. Hány százalék teljesült?|90%|80%|A teljesített ügyek számát oszd el a vizsgált húsz üggyel. A két késő jegy 10 százalék.
#agent-proba|Ügynökök minőségi kapui|sequence|Művelet
Tervezet és küldés|A felhasználó csak levélvázlatot kért. Meddig menjen az ügynök?|Mentett vázlatig|Elküldésig|A címzettnek továbbítás külön művelet. A tervezetet még módosíthatja a felhasználó.
Eszközhibák|A lekérdezés időtúllépést jelez. Mit közöljön a készletről az ügynök?|Ismeretlen|Nincs készlet|A sikertelen lekérdezésből semmilyen darabszám nem következik. Jelezd a hiányzó választ.
Átadási csomag|Egy vitatott visszatérítést ember vesz át. Mit kapjon?|Tényeket és nyitott kérdést|Csak egy sorszámot|A releváns bizonyítékok és az utolsó sikeres lépés segít elkerülni az ismételt munkát.
Végtelen újratervezés|A terv ötödször ugyanoda jut új információ nélkül. Mit tegyen a vezérlő?|Álljon meg és jelezzen|Kezdje elölről|Az ismétlődő állapot és az elfogyó lépéskeret leállási feltétel lehet.
Eredmény igazolása|A mentési művelet sikerüzenetet adott. Mi ellenőrzi a létrejött rekord mezőit?|Visszaolvasás|Újabb mentés|A létrejött azonosítóval kérd le a rekordot és hasonlítsd össze a kért értékekkel.
Szerepek szétválasztása|Egy ügynök javaslatot készít, egy másik ellenőriz. Mit kapjon az ellenőr a javaslaton túl?|Eredeti követelményt|Csak dicséretet|Az ellenőrnek saját viszonyítási alap kell. A követelmény alapján tételenként jelezheti az eltéréseket.
#rag-proba|Dokumentumkereső diagnózis|evidence|Keresés
Megtalált forrás|A jó bekezdés a találatok között van, de a válasz felcseréli a két díjat. Hol kezdd a vizsgálatot?|Válaszképzésnél|Fájlfeltöltésnél|Ellenőrizd, hogy a találat ténylegesen bekerült-e a modell bemenetébe, és a válasz megtartotta-e a hozzárendelést.
Határon kettévágva|A szabály és a kivétel két külön részletbe került. Mivel kísérletezel?|Szakasz alapú bontással|Véletlen sorrenddel|Az egy gondolathoz tartozó bekezdéseket együtt érdemes tesztelni. Vizsgáld a kivétel visszakereshetőségét is.
Pontos cikkszám|A felhasználók hosszú termékkódokat írnak. Mi egészítheti ki a jelentésalapú keresést?|Pontos kulcsszókeresés|Kódok elhagyása|Egyetlen karakter eltérése más terméket jelölhet. A szó szerinti egyezés ezt megőrzi.
Találati fedés|Négy releváns részletből hármat talált meg a kereső. Mennyi a visszahívás?|75%|25%|A megtalált releváns részleteket oszd az összes ismert releváns részlet számával.
Zajos lista|Öt visszaadott részletből kettő releváns. Mennyi a precizitás?|40%|60%|A két hasznos találatot oszd az öt megjelenített találattal.
Visszavont szabályzat|A régi és az új dokumentum is megtalálható. Mi segíti a ma érvényes szöveg kiválasztását?|Érvényességi metaadat|Fájlméret|Az érvényesség eleje és vége alapján szűrj. A régi verzió történeti kérdéshez továbbra is kellhet.
Nincs válasz a tárban|A dokumentumok egyike sem ír a kérdezett kedvezményről. Mi a megbízható reakció?|Jelezni a forráshiányt|Becsült díjat idézni|A forrás hiánya nem bizonyítja, hogy a kedvezmény nem létezik. Kérj megfelelő dokumentumot.
#kiserlet|A/B kísérletek műhelye|compare|Kísérlet
Kísérleti egység|Egy ügyfél több eszközt használ. Milyen szinten sorsolj, ha mindig ugyanazt a változatot kell látnia?|Ügyfélszinten|Oldalbetöltésenként|Az állandó ügyfélkulcshoz kötött besorolás megakadályozza a változatok közti átjárást.
Előre rögzített cél|Húsz mutatót követsz. Mikor jelöld ki az elsődlegeset?|Indítás előtt|Az eredmények után|Az utólag legkedvezőbbnek látszó mutató kiválasztása félrevezető lehet. A többit kezeld feltáró mérésként.
Kontrollcsoport|Az új felületet egy ünnepi héten vezetik be. Melyik összehasonlítás kezeli jobban a közös időhatást?|Egyidejű kontroll|Előző január|Az egyidejű véletlen besorolás mellett mindkét csoportot ugyanaz az ünnepi időszak érinti.
Arány vagy darab|A változat 10/100, B változat 15/300 vásárlást hozott. Melyik konverziós aránya magasabb?|A|B|A aránya tíz, B aránya öt százalék. A nagyobb darabszám itt több megjelenésből született.
Mellékhatás|A rendelés gyorsabb, de a hibák száma nő. Mit mérj a sebesség mellett?|Hibaarányt|Csak kattintásszámot|A hibaarány védőmutató. Előre határozd meg, mekkora romlás mellett nem vezeted be az új megoldást.
Korai leállítás|Naponta megnézed a hagyományos fix mintás tesztet, és az első kedvező napon leállítanád. Mi a jobb eljárás?|Előírt mintaterv|Első kedvező nap|Az ismételt döntések torzíthatják a hibaarányt. Korai leállításhoz előre tervezett szekvenciális eljárás kell.
#ido|Idősoros adathibák|timeline|Mérés
Két óra között|A mérő 10:00 és 11:00 között 30 eseményt rögzített. Melyik mező kell az órán belüli csúcshoz?|Eseményenkénti idő|Csak az órás összeg|Ugyanaz a harminc esemény érkezhetett egyszerre vagy egyenletesen. Az összegből a mintázat elveszett.
Időzóna egyeztetése|Két napló ugyanazt a műveletet más helyi idővel rögzíti. Mi előzze meg az időrendet?|Közös időalap|Szöveges rendezés|Az eltolással együtt értelmezd az időpontokat, majd egységes időalapra hozva rendezz.
Visszaállított óra|Ősszel ugyanaz a helyi óra kétszer fordul elő. Mi különbözteti meg a két időpontot?|UTC-eltolás|Hét napja|A helyi dátum és óra önmagában ismétlődhet. Az eltolás az abszolút pillanatot is azonosítja.
Számláló újraindul|A kumulált mérő 990 után 3-at mutat. Mit ellenőrizz negatív fogyasztás közlése előtt?|Újraindulást|Grafikon színét|Nullázás vagy túlcsordulás megszakíthatja a számláló folytonosságát. A két szakaszt külön kell feldolgozni.
Egyenetlen időköz|Egy érték 1 órán át 10, majd 3 órán át 30. Mennyi az idővel súlyozott átlag?|25|20|Az érték és idő szorzatainak összege száz. Négy órával osztva huszonötöt kapsz.
Dupla határpont|Az első ablak [9,10), a következő [10,11). Melyikbe tartozik pontosan 10 óra?|A másodikba|Mindkettőbe|A jobb szélt kizáró intervallumok közös határpontja csak egyszer számít.
Késleltetett mérő|A szenzor ötpercenként mér, de óránként küld. Mennyi mérés várható egy teljes órában?|12|60|Hatvan percet ötperces szakaszokra osztva tizenkét mérés adódik. A küldések száma ettől független.
#munka|Folyamatszervezés|brief|Feladat
Folyamatban lévő munka|A csapat egyszerre legfeljebb négy ügyön dolgozik. Három aktív. Hány újat vehet fel?|1|4|A négyes korlát az összes párhuzamos munkára vonatkozik. A már aktív ügyeket vond le.
Várakozás költsége|Egy feladat hat órát vár és két órán át dolgoznak rajta. Mennyi az átfutási idő?|8 óra|2 óra|Az átfutás a várakozást is magában foglalja. A két óra csak az aktív munka.
Sorban álló jóváhagyás|A munka elkészült, a jóváhagyó szabadságon van. Mit jelezzen a tábla?|Blokkolt állapotot|Befejezést|A kiadás feltétele még hiányzik. A blokkolás oka és felelőse segíti a megoldást.
Átadás vesztesége|A második csapat újra bekéri a már megadott adatokat. Mivel kezdd a javítást?|Átadási mezők egyeztetésével|Újabb várólistával|Nézd meg, milyen információ vész el a határon. Közös azonosítóval a meglévő adat visszakereshető.
Legrégebbi ügy|Három azonos prioritású ügy 2, 8 és 5 napja vár. Melyik sérti először a tíznapos célt?|A nyolcnapos|A kétnapos|A nyolcnapos ügynek két nap tartaléka maradt. A várakozási időt külön is figyeld.
Párhuzamos előkészítés|Két független feladat 4 és 7 perc. Egyszerre indulnak. Mikor kész mindkettő?|7 perc múlva|11 perc múlva|A hosszabb ág határozza meg a befejezést. Az összes munkaidő ettől még tizenegy perc.
#adatmodell|Csillagséma a gyakorlatban|star|Adatmodell
Tény szemcséje|Egy rendelés több terméket tartalmaz. Termékszintű bevételhez mi legyen egy tényrekord?|Rendelési sor|Havi végösszeg|A rendelési sorhoz egyértelműen hozzárendelhető a termék. A havi összegből ez a bontás már nem állítható elő.
Leíró attribútum|A termék színét sok eladásnál használod szűréshez. Hova illik a csillagsémában?|Termékdimenzióba|Összeg mezőbe|A szín leíró jellemző. A termékkulcs köti az értékesítési sorokhoz.
Két dátumszerep|A rendelés hétfőn, a kiszállítás szerdán történt. Melyik dátum szerinti nézet méri a feladott csomagokat?|Kiszállítási|Rendelési|Ugyanaz a naptár két szerepben használható. A mérés nevénél tüntesd fel a szerepet.
Történeti régió|Egy ügyfél júliusban költözött. A májusi forgalmat az akkori régióba kell sorolni. Mi szükséges?|Időben verziózott cím|Csak az új cím|A tranzakció napján érvényes címváltozatot keresd meg. Az új cím felülírása átírná a múltat.
Ismeretlen termék|Két értékesítéshez még nincs terméktörzs. Mi őrzi meg a teljes bevételt?|Ismeretlen kategória|Sorok eldobása|Gyűjtsd külön a hiányzó kapcsolatokat és javítsd később. Az összeg addig is egyeztethető.
Átlagok tárolása|Telephelyenként eltér a vásárlások száma. Mit tárolj az összevont kosárátlaghoz?|Összeget és darabot|Csak átlagot|Az összevont átlaghoz a teljes bevételt a teljes vásárlásszámmal kell osztani.
Két ténytábla|Egy termékhez két eladás és három visszáru tartozik. Hány sor lesz közvetlen, csak termékkulcsos illesztéssel?|6|5|Mindkét eladás három visszáruval párosul. Azonos szintre összesítve kerüld el a többszörözést.
`.trim().slice(1).split('\n#');
// A lejátszó ugyanebből a leírásból olvassa a csomópontok helyét és a mód nevét.
// Sor, oszlop. A nulla teljes szélességű elemet jelent.
AK.dontesModok={
 brief:['Döntési terv',[[1,0],[2,1],[2,2],[3,0],[4,0]],'Elvárás'],
 evidence:['Forráspróba',[[1,0],[2,1],[2,2],[3,1],[3,2]],'Bizonyíték'],
 pipeline:['Adatút',[[1,1],[1,2],[2,2],[2,1],[3,0]],'Szűrő'],
 join:['Illesztés',[[2,0],[1,1],[1,2],[3,1],[3,2]],'Egyezés'],
 stack:['Verem',[[4,0],[3,1],[3,2],[2,0],[1,0]],'Kiemelés'],
 sequence:['Híváspár',[[1,1],[1,2],[2,1],[2,2],[3,1]],'Válasz'],
 star:['Döntési csillag',[[2,0],[1,1],[1,2],[3,0],[4,0]],'Mutató'],
 compare:['Összevetés',[[1,0],[2,1],[2,2],[3,2],[3,1]],'Mérce'],
 bridge:['Eltéréshíd',[[2,1],[1,1],[1,2],[2,2],[3,0]],'Egyeztetés'],
 timeline:['Időrend',[[1,0],[2,0],[3,0],[4,0],[5,0]],'Időablak'],
};
const ids=[];
for(const group of cases){
 const [head,...lines]=group.split('\n');
 const [slug,cim,mod,source]=head.split('|'),id='dontes-'+slug;
 const gate=AK.dontesModok[mod][2];
 ids.push(id);
 const leckek=lines.map((row,i)=>{
   const [title,o,right,wrong,why]=row.split('|');
   const h=(i+ids.length)%2,v=h?[wrong,right]:[right,wrong];
   const pick=h?'c':'b';
   const n=[['a',source,'','u'],['b','A lehetőség',v[0],'a'],['c','B lehetőség',v[1],'a'],['d',gate,'','t'],['e','Döntés','','s']];
   const s=[
     {c:'Helyzet',t:o,on:['a']},
     {c:'Mérlegelés',t:'A két lehetőség közül melyiket választanád? A: '+v[0]+'. B: '+v[1]+'.',on:['a','b','c'],go:[['a','b','A változat'],['a','c','B változat']]},
     {c:gate,t:why,on:[pick,'d'],go:[[pick,'d',right]]},
     {c:'Eredmény',t:'A helyes válasz: '+right+'. '+why.split('. ').at(-1),on:['d','e'],go:[['d','e','Ellenőrzött válasz']]}
   ];
   return {id:'eset-'+(i+1),cim:title,o,mod,n,e:[['a','b'],['a','c'],[pick,'d'],['d','e']],s,r:[right,why],q:{k:o,v,h,m:why}};
 });
 AK.add({id,cim,szin:'sapphire',leiras:'Döntési helyzetek · '+leckek.map(l=>l.cim).slice(0,3).join(', '),leckek});
}
AK.utak.push({id:'dontesek',cim:'Döntési műhelyek',leiras:'Húsz témakör, 130 önálló döntési helyzet.',k:ids});
})();
