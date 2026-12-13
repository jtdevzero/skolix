# SKOLIX
## 5.0 · Olvasás és alkalmazás

Az Aa gomb három betűstílust és négy magyarázatméretet kínál. A helyi beállítás kulcsa `skolix-reading-v1`, külön a tanulási mentéstől. A szókiemelés a böngésző magyar hangjának szóhatár-eseményeitől függ. A jelenet szövege a meglévő jegyzetbe emelhető.

- A `#/muhely` a teljes szövegben keres. A tíz válogatás a meglévő kurzusokból épül fel, mindegyiket egy önálló döntési gyakorlat egészíti ki. A kapcsolatok azonos ábrafeliratok és címek alapján készülnek.
- A `#/vallalat` heti projekt négy ellenőrzés után nyomtatható összefoglalót ad. A nyolc számsor heti váltásban ismétlődik. A projekt állapota a nézet elhagyásáig él.
- A 4.5-ös kézi ellenőrzési lista továbbra is érvényes. Fizikai iPhone-on próbáld ki az Aa ablakot, a hosszú feliratokat, a szókiemelést, a nagyított ábra görgetését és a nyomtatást is. Az automatikus ellenőrzés nem igazol teljes WCAG-megfelelést.


120 kurzus · 1200 lecke · 32 útvonal, köztük 12 szakmai pálya · 15 szimuláció, 10 kétlépcsős labor és 8 építőműhely. Az önálló alkalmazás a régi AI-kurzus stabil kiadásából indult. A migráció részletei a [vizsgálati jegyzőkönyvben](docs/AUDIT.md) olvashatók.

Narrált, jelenetekre bontott interaktív leckék magyarul: LLM-ek, agentek, memória, MCP, RAG, rendszertervezés. A folyamatokat mozgó csomagok, a szerkezeti leckéket lépésenként kiemelt ábra szemlélteti.

Saját tananyag: a szövegeket, a jeleneteket és a diagramokat mi írtuk. Más szolgáltatás kurzusának szövege vagy leckelistája nincs benne.

- Statikus oldal, build nélkül: `index.html`, `assets/` (motor és stílus), `kurzusok/kNN-*.js` (a leckék tartalma), `fonts/` (helyi Pixelify Sans, Cardo és Inter, SIL OFL).
- A haladás csak a böngésző localStorage-ában tárolódik (`ai-kurzus-v1`).
- A narráció a böngésző beépített hangját használja (`speechSynthesis`). Ha nincs magyar hang, a felirat olvasási tempóban lép tovább.
- A Perzival magyarázatai a lecke saját jeleneteiből és adatátadásaiból épülnek fel. Nincs távoli AI-hívás.
- A profilban a heti cél és a jegyzetek külön helyi adatként élnek. Az eredeti JSON-mentés kizárólag a régi haladási mezőket tartalmazza.
- Az offline másolatot a Profilban lehet letölteni és törölni HTTPS-en vagy localhoston. A gyorsítótár verzióját kiadáskor frissíteni kell a sw.js-ben. A frissítéshez online kapcsolat és a régi lapok bezárása szükséges.

## 4.5 · Mitől lesz kész egy lecke?

A három kérdés egy körben adott három helyes válasszal teljesíthető. Az „Ezt már tudom” gomb a próbához ugrik. Az első kérdés továbbra is a Leitner-ismétlőbe kerül. A korábbi teljesítéseket megtartjuk, ezért egy régi pipa önmagában nem igazolja az új próba teljesítését.

A Javítóműhely a `#/javitas` címen az utolsó hibás válaszokból legfeljebb tízet ad. A sikeres javítás törli a megfelelő kérdést a listáról. A külön tárolt `skolix-javitas-v1` a teljes profilmentés része. A régi haladásmentés formátuma változatlan. Az önálló gyakorlóvizsga első, hibátlan köréért nyomtatható vagy letölthető helyi igazolás jár, amely nem hivatalos képesítés.

A [kiadási jegyzőkönyv](docs/QA-4.5.md) tartalmazza a tesztek határait és a kézi próbákat.

## Fejlesztés és ellenőrzés

A gyökérből statikus fájlkiszolgálóval futtatható. Például `python3 -m http.server 8000 --bind 127.0.0.1`. A weboldalhoz nincs csomagtelepítés vagy fordítás. A böngészőteszthez a korábbi repóból átvett Playwright szükséges.

```sh
npm ci
npx playwright install --with-deps chromium webkit
node tests/final.cjs
npm test
npm run test:academy
```

A TERV.md a korábbi alkalmazás történeti terve. A további kiadásokhoz a [fejlesztési terv](docs/ROADMAP.md) az irányadó.

## Új lecke írása

Egy lecke kompakt adat, a motor rajzolja ki. Séma a `kurzusok/k01-memoria.js` fejlécében. Elrendezések: `flow` (sorokban, kígyózva), `hub` (középen egy elem), `cycle` (körforgás), `layers` (egymás alatt), `split` (szétosztás és összegyűjtés). A pozíciókat a motor számolja, telefonon automatikusan álló elrendezésre vált.

Új kurzusfájl után fel kell venni egy `<script>` sort az `index.html`-ben.

## 1.1 · Gyakorlás

A térképen az útvonal következő befejezetlen leckéjére lehet ugrani. A Tanulás oldalon a kurzus végén vizsga indítható. Hibás válaszok esetén csak azokból kérhető új kör, erre a rövidebb körre nem jár vizsgaemléklap. A DunaTel-esetekben a döntést következmény és háromlépéses sorrendfeladat követi. A Profil külön JSON-fájlba exportálja a jegyzeteket. Importáláskor a meglévő szöveg élvez elsőbbséget.

A GitHub Pages forrása a Settings / Pages részben legyen GitHub Actions. A főág ellenőrzése után a publish feladat csak a statikus oldalhoz szükséges fájlokat teszi közzé.

## 1.2 · Riportműhely

A kezdőlapról és a Labor menüből elérhető `#/riport` három fiktív havi kivonatot kínál. A tanuló kiszűri az ismétlődést, kiszámolja a tervhez viszonyított eltérést, majd ellenőrzi a mintaszöveg bizonyítható állításait. A jóváhagyott jelentés helyi szövegfájlba tölthető. A feladatok állása a `skolix-report-v1` kulcson marad az eszközön, a régi haladásexport tartalma változatlan. A műhely előre megírt példákat használ. Nincs adatfeltöltés vagy modellhívás.

## 2.0 · Tudásváros

A kezdőlap öt szakmai épülete és a mentor billentyűzettel is elérhető. A Karrierutak nézetben kiválasztott útvonalat és a sikeres záróküldetéseket a böngésző a régi haladási fájltól külön tárolja. Az új 13 kurzus 124 négyjelenetes döntési gyakorlatot tartalmaz.

- `#/career` alatt öt pálya közül választhatsz. A pályák szabadon átjárhatók. A választás a kezdőlap ajánlását módosítja.
- `#/boss` alatt három döntésből álló gyakorló küldetés indul. A hibás választ magyarázat és újabb próbálkozás követi.
- `#/mentor` alatt Perzival a címek és a leckék szavainak előfordulása alapján rangsorol. A ritka szavak és a címek nagyobb súlyt kapnak. A találat a lecke egyik tanulságát mutatja. A keresés nem generál szöveget.
- `#/play` alatt a helyi naiv Bayes-osztályozó rövid szövegeket sorol két kategóriába. A minták a nézet elhagyásakor törlődnek. A többi nézet szemléltető szimuláció, külső modell vagy MCP-kiszolgáló nélkül.
- `#/builder` a számlázási folyamat öt lépésének összeállítására szolgál. A három mintakód egy pozitív, egy nulla összegű és egy hiányzó rekordot modellez. Az átadás csak helyi szimuláció.

A korábbi tartalom mellett az új kurzusokat is szakmai lektorálással érdemes tovább finomítani. Az automatizált próbák a működést és az adatszerkezetet ellenőrzik.

## 2.5 · Tanulási terv és gyakorlótér

A kezdőlapról elérhető a terv (`#/studio/plan`), a tíz számolólabor (`#/studio/work`) és a portfólió (`#/studio/shelf`). Az öt kérdéses gyorsfelmérés az aktuális tervet rendezi át, az ismétlési állapotot nem írja felül. A hőtérkép a tartós kvízelőzményeket használja. Az előzménylink a kurzus sorrendjét követi. A korábbi leckék három szintje a meglévő anyagból válogat, a számítási módszerek külön szerkesztett magyarázatot is kapnak.

Az új 40 kurzusban 40 bevezető döntés és 490 kapcsolódó számítási feladat szerepel. A négy közös módszer a besorolás, a kötegelés, a táblák illesztése és a terv–tény bontás. A feladatok kitalált adatokkal működnek. A szakmai lektorálás még nyitott.

A profil teljes mentése külön `skolix-full-1` fájlt készít. Importkor megerősítés után a helyi adatokat a fájl tartalmára cseréli. Előtte mentsd el az aktuális állást. A régi haladási fájl és a jegyzetexport változatlan. A játékban a laboronként legutóbb megoldott feladatok helyi kulcsa `skolix-projects`. A játszótér ideiglenes tanítópéldái nem kerülnek mentésbe.

## 3.0 · Univerzum

A `#/world` négy városrészt köt össze a szakmai pályákkal. A kiválasztott negyedből elérhető a hozzá tartozó gyakorlat. A `#/medals` a bejárt kurzusok és a naptári hét alapján rajzolja ki a gyűjteményt és a heti feladatsort. A heti válogatás korábban elvégzett leckét is tartalmazhat.

A leckékben a tíz kiegészítő ábra az eredeti öt jelenetmód mellett érhető el. A kapcsolati mátrix a ténylegesen animált adatátadásokat számlálja. A kördiagram és a sugárdiagram a jelenetekben aktív elemekből dolgozik. Az öt felidéző kártya a lecke anyagából áll össze, a kvíz pontozása változatlan.

A `#/forge` műhelyekben minden művelet a böngészőben történik. Az SQL és a Python szerkesztő a kiírt nyelvi részhalmazt értelmezi, teljes programokat nem futtat. A munkalap két cella műveletét vagy egy oszlop egybefüggő tartományának összegét számolja. A neuron egy perceptron. A folyamat és az agent előre meghatározott helyi lépésekből rendezhető össze. A beszerzési eset szemléltető modell.

A `#/project/kontroller` mintájára minden szakmai pályához tartozik egy önálló feladat. A megoldást és a három önértékelési jelet a `skolix-capstone` kulcs és a teljes mentés őrzi. A szöveges letöltés fájlonként egy megoldást tartalmaz. A korábbi tanulási fájl változatlan maradt.

## 3.4 · Csomagnyomozó

A kezdőlap négy épülete a Tudásváros megfelelő negyedét nyitja meg. A kurzusok korábbi térképe a Világ nézetből érhető el. A 40 számolóműhely egy-egy új alkalmazási feladatot kapott négy feladattípusból. A korábbi leckeazonosítók megmaradtak.

A Csomagnyomozó a jelenetben szereplő küldő és csomag alapján kérdez rá a címzettre. A Jelenet mutatása gomb visszavisz a megfelelő ábrához. A lecke megtekintéséhez egy megnyitáson belül minden jelenetet érinteni kell, az utolsó jelenetnél zárul a lecke. A korábban megszerzett teljesítések megmaradnak.

## 4.0 · Akadémiák és DunaTel

- A `#/orbit` a hibás és esedékes leckéket rangsorolja. Az 5, 15 és 30 perc becslés, leckénként öt perccel. Az öt szint a megtekintés és a kvízsorozat állapotát jelzi.
- A `#/models` tizenöt állítható demonstrációt kínál saját kis ábrával. A lejátszó továbbra is az öt eredeti jelenetsémát olvassa. A kapcsolódó leckék alól közvetlenül elérhetők a modellek.
- A `#/company` három fiktív havi zárás. Mindegyiknél a bizonylatszámot, a tisztított költséget, az eltérést és a minősítést kell megadni.
- A `#/evidence` az utolsó sikeres modellbeállítást és a lezárt hónapokat tárolja. A meglévő mentés változatlan. A teljes profilmentésben az opcionális `skolix-evidence-v1` kulcs is szerepelhet.
- Az új felületeket a `node tests/orbit.cjs` teszteli a két szokásos képernyőméreten. A teszt az akadémiai tesztsor része.

## 4.0.1 · Döntési műhelyek

A Világ tíz negyedéből az első négy a meglévő szakmai pályákat nyitja meg. Az 5–10. negyed húsz új kurzust fog össze 130 döntési esettel. A kezdőlap a négy karriernegyed rövidített térképét mutatja. A teljes térkép a `#/world` címen érhető el.

A tíz új lejátszási elrendezés a döntési leckék öt csomópontját rendezi el. A helyzet, a két lehetőség, a mérlegelés és az eredmény közötti utat a lecke adatai vezérlik. A 15 kísérlet ettől külön, továbbra is a Kísérletek menüben működik.
