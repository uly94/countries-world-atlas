# countries-world-atlas
An interactive world atlas featuring 195 countries across six continents, with key geographic, demographic, political, economic, and cultural data. Includes country flags, location maps, searchable tables, and CSV export.

ATLANTE DEGLI STATI DEL MONDO

Contenuto
- index.html: sito statico da aprire con un browser moderno. Non richiede installazione.
- paesi_mondo.csv: dataset semicolon-separated, UTF-8 con BOM, 195 Stati.

Uso
Aprire index.html. Selezionare uno dei sei continenti. Il pulsante “Aggiorna da Wikidata” tenta una richiesta online e aggiorna alcuni campi disponibili; richiede una connessione Internet e che il browser consenta la richiesta al servizio Wikidata. “Esporta dati correnti” scarica un CSV con le modifiche in memoria.

Perimetro geografico
193 Stati membri ONU + Santa Sede e Stato di Palestina. Modello a sei continenti: America è trattata come continente unico; l’Antartide è selezionabile ma non contiene Stati sovrani. La Russia è classificata in Europa; Turchia, Cipro, Caucaso e Kazakistan in Asia.

Campi aggiornati da Wikidata, se documentati
- capitale e coordinate del capoluogo; superficie se mancante; forma/sistema di governo; popolazione (P1082).
- fusi orari, valute, lingue ufficiali, prefissi telefonici e domini internet.
- montagne/cime, fiumi, laghi e città ordinate per popolazione.

Fonti e limiti
- Wikidata è una base di conoscenza collaborativa: copertura e qualità variano tra Paesi. I dati mancanti restano vuoti e le città possono riferirsi a confini/anni diversi.
- Per dati demografici comparabili usare ONU World Population Prospects 2024 (popolazione nazionale) e World Urbanization Prospects 2025 (città/agglomerazioni). Il CSV iniziale conserva la popolazione del dataset di base, esplicitamente marcata come storica; il pulsante può sostituirla con il valore Wikidata P1082 quando presente.
- La CIA ha cessato la pubblicazione del World Factbook nel 2026; il collegamento è mantenuto solo come riferimento storico.

Nota
Il pulsante aggiorna i dati nel browser e consente di esportare un CSV aggiornato. Non può modificare da solo i file già pubblicati sul repository GitHub: dopo l'esportazione, sostituisci manualmente il CSV nel repository per pubblicare la nuova versione.

Fonti da usare per una versione statistica validata
- ONU, World Population Prospects 2024: https://population.un.org/wpp/
- ONU, World Urbanization Prospects 2025: https://population.un.org/wup/
- Wikidata SPARQL/API: https://www.wikidata.org/wiki/Wikidata:Data_access
- CIA World Factbook: https://www.cia.gov/the-world-factbook/ (pubblicazione terminata nel 2026; usare solo come archivio storico). Notizia AP: https://apnews.com/article/fbec61ce16c4b3db59db9cefce0da043

Data di preparazione: 28 dicembre 2026.
