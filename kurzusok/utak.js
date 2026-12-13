/* Tanulási útvonalak: kurzusok ajánlott sorrendben */
window.AK.utak=[
{id:'riport',cim:'Riportműhely',leiras:'A hibás kivonattól az ellenőrzött vezetői összefoglalóig.',k:['riport-adat','riport-terv','riport-ai']},
{id:'telco',cim:'DunaTel',leiras:'A hívásrekordtól a vezetői döntésig.',k:['dunatel','adatbazis','api','adatmernok','sap-fico']},
{id:'ai',cim:'AI-építő',leiras:'Az alapoktól a működő, biztonságos AI-rendszerig.',k:['llm','agent','rag','mcp','ai-gyakorlat','biztonsag','mlops','gt-alapok']},
{id:'backend',cim:'Háttérrendszer és felhő',leiras:'Hogyan épül, fut és marad életben egy nagy rendszer.',k:['rendszer','halozat','adatbazis','api','devops','felho','elosztott','megbizhatosag']},
{id:'biztonsag',cim:'Biztonság',leiras:'Titkosítás, hálózat, webes támadások és védekezés.',k:['kripto','halozat','webbiztonsag','biztonsag','oprendszer','megbizhatosag']},
{id:'adat',cim:'Adat és elemzés',leiras:'SQL, statisztika, A/B tesztek, ábrák és előrejelzés: döntések adatból.',k:['adatbazis','sql-gyakorlat','statisztika','ab-teszt','vizualizacio','idosorok']},
{id:'mobil',cim:'Mobil és kliens',leiras:'Mobilapp, offline működés, push, teljesítmény és hozzáférhetőség.',k:['mobil-alapok','offline-first','push','app-teljesitmeny','hozzaferhetoseg']},
{id:'sap',cim:'SAP-tanácsadó',leiras:'S/4HANA, pénzügy, logisztika, gyártás, Basis és a bevezetési projekt.',k:['erp','sap-alapok','sap-fico','sap-mm-sd','sap-pp','sap-basis-abap','sap-bevezetes']},
{id:'vezeto',cim:'Vezető és tanácsadó',leiras:'ERP, adat, folyamatok és AI üzleti szemmel.',k:['erp','adatmernok','eletciklus','tervezes','ai-gyakorlat','felho']},
{id:'alapok',cim:'Programozói alapok',leiras:'Operációs rendszer, nyelvek, algoritmusok, Git és web.',k:['oprendszer','nyelvek','algo','git','web','tervezes']}
];
AK.karrier=[
 {id:'mernok',cim:'AI Engineer',leiras:'Válassz forrást, tervezz agentet és teszteld a válaszait.',k:['llm','tudasbazis','agent-terv','ai-teszt','mlops']},
 {id:'kontroller',cim:'Kontroller',leiras:'Építs ellenőrizhető tervet és magyarázd el az eltérést.',k:['riport-adat','koltseg','riport-terv','forecast','riport-ai']},
 {id:'elemzo',cim:'Adatelemző',leiras:'Kösd össze a táblákat, ellenőrizd az adatot és mérj termékhasználatot.',k:['adat-minoseg','sql-elemzes','termek','statisztika','vizualizacio']},
 {id:'tanacsado',cim:'SAP-tanácsadó',leiras:'Kövesd a bizonylatokat a beszerzéstől a zárásig.',k:['sap-alapok','sap-beszerzes','sap-kontroll','sap-bevezetes','ai-iroda']},
 {id:'tervezo',cim:'Rendszertervező',leiras:'Méretezz szolgáltatást és azonosítsd a késések okát.',k:['arch-dontes','api','elosztott','uzem','megbizhatosag']}
];
AK.utak.push(...AK.karrier);
