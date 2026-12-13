# Skolix 4.5 · kiadási jegyzőkönyv

## Automatikusan ellenőrizhető

- A tartalomteszt 1200 egyedi címet és 3600 különböző kérdésszöveget vizsgál. Az első kérdés a lecke eredeti kérdése. Az 500 korai leckénél két ábra- vagy sorrendfeladat, 570 műhelyleckénél két számítási változat, 130 döntési esetnél egy indoklás és egy kapcsolódó alkalmazás egészíti ki.
- A 46 adatküldés nélküli leckében a szerkezetet tanítjuk. Ezek 27 rétegábrát és 19 központi ábrát tartalmaznak. A motor itt nem állít elő mesterséges adatforgalmat.
- A numerikus ellenőrzés az esetek szövegéből olvassa ki az adatokat, és külön számításokkal ellenőrzi az 530 eredeti és 1140 új számítási feladatot.
- A diagramteszt Chromium alatt 390 × 844 és 1280 × 900 méreten vizsgálja a jeleneteket és válaszokat, a csomagok számát, a konzolhibákat, a vízszintes görgetést és kijelölt szövegek ütközését. A módszer nem helyettesíti a vizuális lektorálást.
- A rövid WebKit-próba a keresést, a forrásjegyzéket, a hibás válasz javítását, a sikeres tudáspróbát és a vizsgát érinti. A letöltést Chromium alatt vizsgáljuk.
- A 32 tematikus háttérforrás elérhetőségét a szerkesztés során ellenőriztük. A címek szövegként jelennek meg, külső betöltés nélkül. Ez nem igazolja automatikusan a tananyag minden állítását.

## Kézi ellenőrzés · nyitott

- [ ] Fizikai iPhone, Safari, álló és fekvő nézet. A fókusznézetből visszatérve a könyvjelző és a következő jelenet is elérhető.
- [ ] VoiceOver használatakor a fókusz kövesse a kérdést, a magyarázatot és a következő gombot. A helyes válasz szín nélkül is érthető legyen.
- [ ] Magyar hanggal próbáld ki az indítást, a szünetet és a sebességváltást. Hang nélkül ellenőrizd a feliratot és az időzítést.
- [ ] Első eszközön készíts próbaadatokkal teljes mentést. Másik eszköz üres profiljában importáld, majd vesd össze a pipát, a jegyzetet, a javítólistát és az ismétlési időt. A teljes visszaállítás lecseréli a meglévő helyi adatokat.
- [ ] Független szakmai lektor ellenőrizze az esetek egyértelműségét és a magyarázatok pontosságát.

## Visszaállítás

A korábbi stabil kiadás a 4.0.1, a Git-azonosítója d0b36cd. Visszaállítás előtt a teljes mentés mellett készüljön hagyományos haladásmentés is. A korábbi verzió az új javítólista mezőjét nem ismeri. Hibás kiadásnál készíts visszavonó PR-t új gyorsítótár-verzióval, majd ellenőrizd az offline újratöltést is.
