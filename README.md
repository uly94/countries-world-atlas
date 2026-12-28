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

AVVERTENZA SULLA QUALITÀ
Questo rilascio è una base esplorativa, non un dataset ufficiale completo. I dati base di superficie, capitale, fuso orario, valute, prefissi, lingue ufficiali e popolazione sono stati compilati a partire dal dataset locale Python CountryInfo (snapshot storico); la popolazione in particolare NON è una stima ONU aggiornata al 2026. Alcuni valori di Andorra, Montenegro, Myanmar, Santa Sede e Palestina sono stati inseriti come valori di riferimento e devono essere verificati. Le celle vuote indicano dati mancanti o non comparabili; non sono stati inventati dati per città, età mediana, percentuali di religione/lingua, montagne, fiumi, laghi, compagnie aeree o ferroviarie.

Fonti da usare per una versione statistica validata
- ONU, World Population Prospects 2024: https://population.un.org/wpp/
- ONU, World Urbanization Prospects 2025: https://population.un.org/wup/
- Wikidata SPARQL/API: https://www.wikidata.org/wiki/Wikidata:Data_access
- CIA World Factbook: https://www.cia.gov/the-world-factbook/ (pubblicazione terminata nel 2026; usare solo come archivio storico). Notizia AP: https://apnews.com/article/fbec61ce16c4b3db59db9cefce0da043

Data di preparazione: 28 dicembre 2026.
