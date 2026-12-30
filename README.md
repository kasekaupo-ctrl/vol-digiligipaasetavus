# VOL Digiligipääsetavus

WordPressi plugin VOL.ee digiligipääsetavuse aruande põhjal tehtavateks sihitud parandusteks.

## Paigaldamine

1. Laadi alla [VOL-Digiligipaasetavus-1.0.1.zip](dist/VOL-Digiligipaasetavus-1.0.1.zip).
2. WordPressis vali **Pluginad → Lisa uus → Laadi plugin üles**.
3. Paigalda või asenda olemasolev plugin ja aktiveeri see.
4. Ava **Seaded → VOL Digiligipääsetavus**, tühjenda vahemälu ja korda ligipääsetavuse testi.

Versioon 1.0.1 eemaldab Getwid-akordioni sisemise tühja viitelingi `href` ja `tabindex` atribuudid, et parandada axe `nested-interactive` viga.

Lähtekood: [vol-digiligipaasetavus/](vol-digiligipaasetavus/). Täielik [paigaldus- ja kontrollijuhend](vol-digiligipaasetavus/readme.txt).

Parandused on sihitud, mitte täielik WCAG vastavuse garantii. Kontrolli pärast paigaldamist tegelikul veebilehel. Litsents: GPL-2.0-or-later.
