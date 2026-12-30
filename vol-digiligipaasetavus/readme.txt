=== VOL Digiligip��setavus ===
Contributors: vol
Requires at least: 6.0
Requires PHP: 7.4
Stable tag: 1.0.1
License: GPL-2.0-or-later

VOL.ee 15.12.2026 digiligip��setavuse aruande p�hjal tehtavad sihitud parandused.

== Paigaldamine ==
1. Tee veebilehest ja andmebaasist varukoopia. V�imalusel testi esmalt testkeskkonnas.
2. Ava WordPressi halduses Pluginad -> Lisa uus -> Laadi plugin �les.
3. Vali VOL-Digiligipaasetavus-1.0.1.zip, paigalda ja aktiveeri. Varasema versiooni korral vali olemasoleva plugina asendamine.
4. Ava Seaded -> VOL Digiligip��setavus. K�ik kuus parandust on vaikimisi aktiivsed.
5. T�hjenda WordPressi, veebimajutuse ja CDN-i vahem�lu, kui need on kasutusel.

== Parandused ==
* QW-ACT-R37: Cookie Notice'i kontrast; ainult teadaoleva #cookie-notice komponendi CSS.
* QW-ACT-R19: X-GIS asukohakaardi konkreetse iframe'i title.
* QW-ACT-R12: haridusportaali maakondliku kaardi ja �pilasesinduste artikli nimetus, kui puudub nimi.
* QW-ACT-R65 ja R13: Getwid/jQuery UI akordioni avamisnuppude roll ning suletud paneelide inert/fookus. Axe nested-interactive: akordioni sisemise t�hja v�i sisemise viitelingi href ja tabindex eemaldatakse; p�is ise j��b ainsaks interaktiivseks avamisnupuks.
* N�htav fookusekontuur ja vajadusel p�hisisu vahelej�tmise link.

Plugin ei muuda teiste pluginate faile, teemat ega salvestatud lehesisu. Sihitud DOM-parandused rakenduvad brauseris JavaScriptiga; k�psise kontrast ja fookus CSS-iga. Plugin ei saada andmeid v�listele teenustele. Olemasolevad t�henduslikud lingid ja iframe'ide nimetused j�etakse alles. Kui Getwid kasutab teistsugust struktuuri v�i akordioni p�is sisaldab p�ris navigeerimislinke, ei muudeta p�ise rolli. Sellise juhtumi peab parandama k�sitsi v�i plokki asendades.

== Kontrollnimekiri ==
* https://vol.ee/kontakt/ : kaart, aadress tekstina ja akordion.
* https://vol.ee/haridus/ : koolide kaart, akordionid ja tabelid.
* https://vol.ee/kultuurisundmuse-korraldamise-toetus/ : aastate akordion.
* https://vol.ee/tervisedendus/ : akordionid ja artiklilink.
* https://vol.ee/organisatsioon/eelarve/ : akordion.
* Kontrolli k�igil lehtedel k�psiseb�nnerit (ka esmak�lastaja vaates).
* Tab / Shift+Tab: fookus peab olema n�htav. Enter ja t�hik: akordion avaneb/sulgub. Suletud sisu ei tohi saada fookust; avatud sisu peab olema navigeeritav.
* Kontrolli ka hiirega avamist ja mobiilivaadet; soovitatav ekraanilugeja NVDA v�i VoiceOver.
* Korda Salvia testi samadel lehtedel ning k�sitsi kontrolli suumimist, pealkirju, vorme, PDF-e ja p�hisisuni liikumehhanisme.

== Tagasip��ramine ==
Kui m�ni parandus segab komponenti, l�lita see seadetes v�lja; seej�rel t�hjenda vahem�lu. Plugina deaktiveerimisel l�pevad k�ik selle muudatused. Olemasolev lehesisu j��b puutumata.

== Piirangud ==
See plugin on aruandes toodud HTML-n�idete p�hjal loodud versioon 1.0.1, mitte t�ielik WCAG audit ega vastavuse garantii. Tootmisveebis tuleb kontrollida tegelikku Getwid- ja Cookie Notice-versiooni ning teha kordustest. Kolmanda osapoole iframe'i sisemist ligip��setavust plugin ei muuda.

== Muudatused ==
1.0.1 - parandatud Getwid-akordioni sisemine href="#" link: eemaldatakse href ja tabindex, et negatiivse tabindexiga link ei j��ks interaktiivseks. Uus JS/CSS versiooninumber vahem�lu jaoks.
1.0.0 - esialgne versioon.
