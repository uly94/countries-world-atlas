# countries-world-atlas
An interactive world atlas featuring 205 states (193 UN members, 2 UN observer states and 10 states with limited or no recognition) across five continents (UN M49 regions, with the Americas as one continent; Turkey and Cyprus are placed in Europe, Timor-Leste in Oceania), with key geographic, demographic, political, economic, and cultural data. Includes country flags, location maps, searchable tables, and CSV export.

**ATLANTE DEGLI STATI DEL MONDO**

# Atlante degli Stati del mondo

Sito HTML statico e dataset CSV sui 205 Stati del perimetro adottato: 193 membri ONU, Santa Sede e Stato di Palestina (osservatori ONU) e 10 Stati a riconoscimento limitato, de facto o in libera associazione (Kosovo, Taiwan, Sahara Occidentale/RASD, Isole Cook, Niue, Abcasia, Ossezia del Sud, Transnistria, Cipro del Nord, Somaliland).

# Atlante degli Stati del mondo — versione statica

Sito HTML statico e dataset CSV sui 205 Stati del perimetro adottato: 193 membri ONU, Santa Sede e Stato di Palestina (osservatori ONU) e 10 Stati a riconoscimento limitato, de facto o in libera associazione (Kosovo, Taiwan, Sahara Occidentale/RASD, Isole Cook, Niue, Abcasia, Ossezia del Sud, Transnistria, Cipro del Nord, Somaliland).

## Contenuto
- `index.html`: pagina autonoma con cinque selettori continentali (Africa, America, Asia, Europa, Oceania; attribuzione secondo la classificazione ONU M49, salvo Turchia e Cipro in Europa e Timor Est in Oceania), ricerca, tabella e mini-mappe regionali con il contorno dello Stato evidenziato e la capitale marcata (confini Natural Earth Admin 0 Countries 1:50m, incorporati localmente).
- `paesi_mondo.csv`: copia dei dati incorporati nel sito, scaricabile localmente dalla pagina.
- Il sito non contiene pulsanti di aggiornamento fonti, interrogazioni online, richieste `fetch`, workflow o salvataggio di aggiornamenti nel browser. Il download CSV genera soltanto una copia dei dati statici già inclusi nella pagina.

## Copertura dei campi compilati
Il dataset contiene 205 Stati e 36 colonne (inclusa “Status internazionale”, mostrata nella pagina sotto il nome degli Stati non membri ONU). Tutte le celle sono valorizzate per tutti i 205 record (aggiornamento del 29 dicembre 2026): popolazione della capitale, città principali (7 per Stato oltre alla capitale, con popolazione), età media, forma di governo, vetta più elevata, fiumi, laghi, religioni, lingue, compagnia aerea di bandiera e operatore ferroviario sono compilati 205/205. Per Abcasia, Transnistria, Cipro del Nord e Somaliland l’età media è “Stima non pubblicata”: queste entità non sono coperte da UN WPP e non è stata individuata una stima pubblicata. Dove un fenomeno non esiste il valore lo dichiara esplicitamente (es. “Nessun fiume permanente”, “Nessuna compagnia di bandiera”, “Nessuna rete ferroviaria”).

## Limiti e qualità dei dati
- Non ci sono celle vuote. I valori provengono dalle fonti indicate sotto; nessun valore è stimato senza fonte. Dove una lunghezza o una superficie non è stata verificata è riportato il solo nome.
- Per i profili consultati, i dati geografici e istituzionali provengono dall’archivio pubblico `factbook.json`, mirror storico non ufficiale del CIA World Factbook. Il repository usa codici GEC/FIPS, non codici ISO. La fotografia disponibile termina il 22 gennaio 2026; il CIA ha annunciato la cessazione del Factbook nel febbraio 2026. La pagina del repository descrive licenza di pubblico dominio e limiti della raccolta: https://github.com/factbook/factbook.json.
- Capitale e città principali: la capitale riporta tra parentesi la popolazione; la colonna delle città elenca sette città oltre alla capitale, ciascuna con la popolazione tra parentesi, in ordine di popolazione. Dove le capitali sono più d’una, quelle diverse dalla capitale del dataset restano nell’elenco con la loro qualifica. L’elenco deriva da GeoNames (cities500, consultato il 29 dicembre 2026) con revisione manuale: esclusi quartieri e distretti interni a una stessa città, nomi in forma italiana. Popolazioni, in ordine di priorità: sinottico della voce di Wikipedia in italiano (56 valori); Wikidata, valore più recente con data dal 2005 (1.031 valori); GeoNames, valore senza anno (466 valori). L’anno è indicato quando la fonte lo riporta. Il dato riguarda il comune o l’entità amministrativa, non l’area metropolitana, per cui date e confini variano da città a città; per sette città il valore di Wikidata, riferito all’area metropolitana o a un sottodistretto, è stato sostituito con quello di GeoNames. Le città-Stato fanno eccezione: per Monaco e Singapore sono indicati quartieri o aree urbane, la Città del Vaticano ha un solo centro abitato. Nauru non ha città ed è descritta con i distretti; per Tuvalu e Palau sono indicati i villaggi principali.
- La fonte CIA riporta la sola vetta più elevata, non una classifica delle prime tre. Per correttezza, la colonna è stata rinominata “Vetta più elevata”.
- Fiumi e laghi riportano fino a tre elementi. Dove la scheda CIA non li elenca (115 Paesi per i fiumi, 125 per i laghi) i valori provengono dalle schede Wikipedia dei singoli corsi d’acqua e laghi (lunghezza totale, superficie); gli invasi artificiali sono indicati come tali.
- Religioni: per i Paesi senza dato CIA sono usate le stime Pew Research Center 2020 (via Our World in Data); per gli 11 Paesi non coperti da Pew/OWID è usata la scheda CIA. Lingue: percentuali quando la scheda CIA le pubblica, altrimenti le lingue principali con il loro status (la colonna “Fonte lingue” lo specifica). Gli anni variano da Paese a Paese e non sono sempre confrontabili; le quote linguistiche possono riferirsi a risposte multiple.
- Stati aggiunti il 29 dicembre 2026 (Kosovo, Taiwan, Sahara Occidentale, Isole Cook, Niue, Abcasia, Ossezia del Sud, Transnistria, Cipro del Nord, Somaliland): per i primi cinque, coperti da UN WPP e dal CIA Factbook, popolazione ed età media vengono da UN WPP 2024 e i dati geografici dal Factbook; per le cinque entità de facto i dati vengono da Wikipedia in inglese (sinottico e voci collegate), censimenti e stime locali, citati nelle colonne fonte. Le stime per il Somaliland sono poco affidabili.
- Coordinate delle capitali: corrette il 29 dicembre 2026 per 11 Stati che puntavano a una località omonima o al centro del Paese (Antigua e Barbuda, Brasile, Bulgaria, Cile, Dominica, Gibuti, Grenada, Maldive, Seychelles, Timor Est, Tunisia), usando le coordinate GeoNames della capitale.
- Popolazione: dal 29 dicembre 2026 è la proiezione al 1° luglio 2026 di UN World Population Prospects 2024 (variante media) per tutti gli Stati coperti dall’ONU; in precedenza la colonna conteneva valori storici di un dataset di base (circa 2014), alcuni errati. Il dato ONU per Cipro, Moldavia, Somalia e Georgia comprende anche Cipro del Nord, Transnistria, Somaliland, Abcasia e Ossezia del Sud.
- Correzioni del 29 dicembre 2026: superficie della Serbia (riportava quella della Slovacchia; ora 77.474 km², Kosovo escluso); capitale del Burundi (Gitega, capitale politica dal 2019) e della Guinea Equatoriale (Ciudad de la Paz, decreto del 2 gennaio 2026); fusi orari superati o incompleti di 20 Stati (tra cui Turchia, Siria, Marocco, Namibia, Sudan, Sud Sudan, Libia, Kazakistan, Paraguay, Venezuela, Messico; aggiunti Regno Unito UTC+00:00, Kaliningrad, Canarie, Lisbona, Bougainville, Magallanes); codici delle lingue ufficiali errati di 11 Stati (campo non mostrato nella tabella). Gli offset orari indicano l’ora solare (senza ora legale).
- L’età media è la media aritmetica calcolata dalla popolazione per singolo anno di età di UN World Population Prospects 2024 (variante media, proiezione al 1° luglio 2026), assegnando a ogni età x il valore x+0,5 e alla classe aperta 100+ il valore 102,5. Non è l’età mediana.
- Gli offset orari mancanti sono stati integrati usando IANA TZDB 2026f, prendendo come riferimento il 28 dicembre 2026. Per gli Stati con più fusi sono riportati gli offset distinti; cambi legislativi e ora legale possono modificarli.
- Le valute sono state corrette per i cambiamenti verificati fino al 28 dicembre 2026, tra cui l’adozione dell’euro da parte della Bulgaria (1 gennaio 2026) e la nuova unità della lira siriana dal 2026. Per lo Zimbabwe è indicato ZiG, pur essendo ammesse anche valute estere come moneta legale.
- Compagnie aeree: vettori di bandiera verificati sull’elenco Wikipedia “Flag carrier”; dove non esiste un vettore di bandiera è indicato, con l’eventuale principale vettore privato. Ferrovie: presenza della rete da CIA World Factbook (Transportation > Railways); in alcuni Paesi il settore è diviso tra gestore dell’infrastruttura e operatori passeggeri, distinzione indicata nel valore.

## Fonti principali
- Confini delle mini-mappe: Natural Earth, Admin 0 Countries 1:50m, derivati dal repository pubblico https://github.com/nvkelso/natural-earth-vector. Le geometrie semplificate sono incorporate in `js/country-boundaries.js`; i dati Natural Earth sono di pubblico dominio.
- CIA World Factbook, archivio statico non ufficiale: https://github.com/factbook/factbook.json.
- ONU, World Population Prospects: https://population.un.org/wpp/.
- IANA Time Zone Database: https://www.iana.org/time-zones.
- Pew Research Center / Our World in Data per le stime religiose riferite al 2020: https://ourworldindata.org/religion.
- Commissione europea e BCE per le adozioni dell’euro: https://economy-finance.ec.europa.eu/euro/eu-countries-and-euro_en.
- Governo e Banca centrale del Bahrein: https://www.bahrain.bh/wps/portal/en/BNP/BahrainAtAGlance/AboutBahrain.
- Syrian Arab News Agency / Banca centrale siriana per il cambio monetario 2026: https://sana.sy/en/syria/2286703/.
- Reserve Bank of Zimbabwe per ZiG: https://www.rbz.co.zw/.
- UN World Population Prospects 2024, popolazione per singolo anno di età (popolazione totale ed età media): https://population.un.org/wpp/.
- Pew Research Center, Global Religious Landscape 2025 (dati 2020), via Our World in Data: https://ourworldindata.org/grapher/religious-composition.
- Wikipedia (infobox di fiumi e laghi; elenco dei vettori di bandiera): https://en.wikipedia.org/wiki/Flag_carrier.
- GeoNames, elenco delle località con più di 500 abitanti (città principali): https://download.geonames.org/export/dump/.
- Wikipedia, voce “Nauru” (popolazione dei distretti) e voci degli atolli di Tuvalu (villaggi principali).
- Wikidata, proprietà “popolazione” (P1082), per la popolazione di capitali e città: https://www.wikidata.org/.
- Wikipedia in italiano, sinottico delle voci delle città (campo “Abitanti”): https://it.wikipedia.org/.
- CER: https://www.cer.be/about-us/members; OSJD: https://en.osjd.org/; UIC: https://uic.org/asia-pacific.
- I collegamenti aziendali per i vettori e gli operatori sono riportati nella colonna `Fonte compagnie di trasporto` del CSV.

Data di preparazione: 28 dicembre 2026; completamento delle celle mancanti: 29 dicembre 2026.
