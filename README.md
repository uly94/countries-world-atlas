# countries-world-atlas
An interactive world atlas featuring 195 countries across six continents, with key geographic, demographic, political, economic, and cultural data. Includes country flags, location maps, searchable tables, and CSV export.

**ATLANTE DEGLI STATI DEL MONDO**

# Atlante degli Stati del mondo

Sito HTML statico e dataset CSV sui 195 Stati del perimetro adottato (193 membri ONU + Santa Sede + Stato di Palestina).

# Atlante degli Stati del mondo — versione statica

Sito HTML statico e dataset CSV sui 195 Stati del perimetro adottato (193 membri ONU + Santa Sede + Stato di Palestina).

## Contenuto
- `index.html`: pagina autonoma con sei selettori continentali, ricerca, tabella e mappa schematica della capitale.
- `paesi_mondo.csv`: copia dei dati incorporati nel sito, scaricabile localmente dalla pagina.
- Il sito non contiene pulsanti di aggiornamento fonti, interrogazioni online, richieste `fetch`, workflow o salvataggio di aggiornamenti nel browser. Il download CSV genera soltanto una copia dei dati statici già inclusi nella pagina.

## Copertura dei campi compilati
Il dataset contiene 195 Stati e 35 colonne. I campi compilati con valori specifici sono: fusi orari 195/195; città/agglomerazioni documentate 31/195; forma e sistema di governo 23/195; vetta più elevata 25/195; fiumi 20/195; laghi 19/195; religioni 27/195; lingue con percentuali 13/195; vettori aerei di bandiera identificati 11/195; operatori ferroviari identificati 41/195. Popolazione, superficie, capitale, coordinate, valuta, prefisso e dominio sono presenti per tutti i 195 record.

## Limiti e qualità dei dati
- Le celle vuote vengono mostrate come “Non disponibile”: non equivalgono a zero o all’assenza del fenomeno. Non ho inserito stime inventate per riempire ogni cella.
- Per i profili consultati, i dati geografici e istituzionali provengono dall’archivio pubblico `factbook.json`, mirror storico non ufficiale del CIA World Factbook. Il repository usa codici GEC/FIPS, non codici ISO. La fotografia disponibile termina il 22 gennaio 2026; il CIA ha annunciato la cessazione del Factbook nel febbraio 2026. La pagina del repository descrive licenza di pubblico dominio e limiti della raccolta: https://github.com/factbook/factbook.json.
- Le agglomerazioni urbane sono riportate solo quando pubblicate nella scheda della fonte. Sono ordinate per popolazione decrescente; il numero e l’anno di riferimento cambiano da Paese a Paese. Non tutte le schede riportano otto centri e le agglomerazioni non equivalgono sempre a comuni amministrativi. La capitale è inclusa quando è presente tra i centri pubblicati.
- La fonte CIA riporta la sola vetta più elevata, non una classifica delle prime tre. Per correttezza, la colonna è stata rinominata “Vetta più elevata”.
- Fiumi e laghi riportano fino a tre elementi quando la scheda contiene dati; lunghezze, superfici, bacini condivisi e invasi artificiali sono riportati come descritti dalla fonte.
- Le percentuali religiose e linguistiche sono riportate solo quando esplicitamente pubblicate. Gli anni variano da Paese a Paese e non sono sempre confrontabili; le quote linguistiche possono riferirsi a risposte multiple.
- L’età media aritmetica non è stata compilata: non è corretto sostituirla con l’età mediana.
- Gli offset orari mancanti sono stati integrati usando IANA TZDB 2026f, prendendo come riferimento il 28 dicembre 2026. Per gli Stati con più fusi sono riportati gli offset distinti; cambi legislativi e ora legale possono modificarli.
- Le valute sono state corrette per i cambiamenti verificati fino al 28 dicembre 2026, tra cui l’adozione dell’euro da parte della Bulgaria (1 gennaio 2026) e la nuova unità della lira siriana dal 2026. Per lo Zimbabwe è indicato ZiG, pur essendo ammesse anche valute estere come moneta legale.
- Compagnie aeree e ferroviarie sono indicate solo quando è stata identificata una compagnia di bandiera o un operatore nazionale. In alcuni Paesi il settore ferroviario è diviso tra gestore dell’infrastruttura e operatori passeggeri; la distinzione è indicata nel valore.

## Fonti principali
- CIA World Factbook, archivio statico non ufficiale: https://github.com/factbook/factbook.json.
- ONU, World Population Prospects: https://population.un.org/wpp/.
- IANA Time Zone Database: https://www.iana.org/time-zones.
- Pew Research Center / Our World in Data per le stime religiose riferite al 2020: https://ourworldindata.org/religion.
- Commissione europea e BCE per le adozioni dell’euro: https://economy-finance.ec.europa.eu/euro/eu-countries-and-euro_en.
- Governo e Banca centrale del Bahrein: https://www.bahrain.bh/wps/portal/en/BNP/BahrainAtAGlance/AboutBahrain.
- Syrian Arab News Agency / Banca centrale siriana per il cambio monetario 2026: https://sana.sy/en/syria/2286703/.
- Reserve Bank of Zimbabwe per ZiG: https://www.rbz.co.zw/.
- CER: https://www.cer.be/about-us/members; OSJD: https://en.osjd.org/; UIC: https://uic.org/asia-pacific.
- I collegamenti aziendali per i vettori e gli operatori sono riportati nella colonna `Fonte compagnie di trasporto` del CSV.

Data di preparazione: 28 dicembre 2026.
