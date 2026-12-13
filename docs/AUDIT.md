# SKOLIX · Migrációs audit

Forrás: jtdevzero/onismeret, b17f154, ai-kurzus/. A cél első importjának Git-fája az eredetivel azonos (a7a33b0314afbff9d041950837140d5161139f21). 68 fájl, helyi betűk és licencek. A régi oldal külön kiadás marad.

| Terület | Ellenőrzés és következtetés |
|---|---|
| Kód | A statikus motorban egy fájl kezeli az útvonalakat, a perzisztenciát és a kirajzolást. Az új képernyők önálló modulokba kerüljenek. A CSS-ben a .steps, .hero és .ctl többször definiált. |
| Tartalom | Mind a 346 azonosító egyedi és szabályos. 1950 egyedi narráció, 1271 címkézett küldés, mindegyik ismert végpontokkal. Mind a 43 kurzus szerepel a nyolc útvonalon. A CLS kérdése a 14. és 42. kurzusban azonos. 131 lecke csak öt jelenetes. |
| Oktatás | A helyes válaszok eredeti pozíciói 10, 328, 8, 0. A pozícióból találgatás ellen a megjelenítéskor keverjük a válaszokat, az eredeti index marad a pontozás alapja. A lecke utolsó jelenetének megnyitása teljesítésnek számít, ez nem bizonyít tudást. |
| Vizuális rendszer | 188 folyamat, 28 réteg, 56 központ, 44 elágazás és 30 ciklus. A 46 adatküldés nélküli leckében a kijelölés hordozza a magyarázatot. A boríték 278 küldésnél jelenik meg. A rövid és elágazó pályák kézi ellenőrzése továbbra is fontos. |
| UX | Kilenc korábbi nézet képei, billentyűzet, fókusz, szünet, teljes ábra, mozgáscsökkentés és két képméret. A JSON-mentés korábban nem hozta vissza az utolsó leckét. Az útvonalak és a teljes katalógus egy hosszú oldalon vannak. |
| Biztonság | Saját eredetű erőforrások, nincs CDN. Az eredeti CSP változatlan. Az importban a dátumokon és kvízszámlálókon szigorítani kell. A mentési hibát a korábbi save elnyelte. A GitHub Pages két útvonala azonos eredeten ugyanazt a tárat látja. A régi és az új oldal egyidejű használata felülírhatja a haladást. Váltás előtt ajánlott a JSON-export. |
| Teszt | Chromium 158, 390×844 és 1280×900. Méretenként 346 lecke, 1950 jelenet, 1271 küldés, 0 jelzett átfedés, túlcsordulás vagy konzolhiba. Mentés, könyvjelző, sorozat, Leitner és szimulált hu-HU beszédvezérlés rendben. |
| Üzemeltetés | A korábbi repóban a böngészőteszt a gyökér Playwright csomagját használta. Az új repó saját célzott ellenőrzést és dokumentációt igényel. A README betűlistájából hiányzott a Pixelify Sans. A korábbi TERV történeti dokumentum. |

A tartalmi ellenőrzés szerkezeti és ismétlődési vizsgálat, szakmai mintavétellel. Nem bizonyítja minden állítás aktualitását. A valódi iOS-hang, a képernyőolvasó, a több eszköz közötti kézi fájlátvitel és a szakértői lektorálás külön ellenőrzést igényel. A jelzett hibaszám a tesztben mérhető DOM-elemekre vonatkozik.

## Az önálló változat ellenőrzése

| Hely az importált változatban | Súly | Eredmény |
|---|---|---|
| assets/app.js, norm és impf.onchange | magas | Az import csak ismert azonosítókat fogad el. Érvénytelen napok és hibás számlálók szűrése, utolsó lecke visszaállítása üres profilnál. |
| assets/app.js, lesson és review | magas | A kvízválaszokat megjelenítéskor keverjük, az eredeti index alapján értékeljük. |
| kurzusok/k14*, 87. sor és k42*, 16. sor | közepes | A második CLS-kérdés helyén képelmozdulást megelőző gyakorlati döntés szerepel. A teszt tiltja az ismétlődő kérdéseket. |
| assets/academy.css, .ctl | magas | A fejlesztés közben kipróbált rögzített vezérlősáv 285 mobilos takarást okozott. A gombok a magyarázat után maradnak a dokumentumban. |
| assets/academy.js, tools | közepes | A fókusznézetből Escape-pel lehet kilépni, a háttér vezérlői ilyenkor nem érhetők el Tab-bal. |
| assets/app.js, save | közepes | Sikertelen mentéskor külön figyelmeztetés jelenik meg. |

A két méret mindegyikén 44 kurzus, 358 lecke, 2010 jelenet és 1295 adatküldés. Az automatizált vizsgálat minden jelenetgombot és leckénként egy kvízválaszt aktivál. A tests/diagram.cjs 28–38. sora sorolja fel a vizsgált szövegeket és a túlcsordulás feltételeit. A teszt nem végez képpontonkénti vizsgálatot.

A tests/academy.cjs próbái lefedik a navigációt, a laborok betöltését, az esetek számát, a vizsgafolyamatot, a kihívást, a fókuszt, a jegyzetek szövegként történő kezelését, az exportot, a visszatöltést és az ismétlést. A tests/offline.cjs külön helyi kiszolgálón ellenőrzi az offline újratöltést, a lecke megnyitását és a gyorsítótár törlését. Az egyes szimulációk minden lehetséges bemenete nem része a próbának.
