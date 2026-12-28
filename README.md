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


**Versione 2.0**

## Modifiche in questa versione
- Le **8 città principali comprendono la capitale** (come prima voce); non vengono più presentate come città “dopo la capitale”.
- La colonna è **Età media (anni)**. Il dato aggiornato viene calcolato come media ponderata della popolazione per età singola da ONU WPP 2024, utilizzando la proiezione al 1° luglio 2026.
- Il fuso orario viene normalizzato in `UTC±HH:MM`; sono rimossi valori abbreviati come `UTC+3` e separatori finali superflui.
- La valuta è espressa in italiano e viene ridotta alla valuta corrente principale. Per alcuni ordinamenti monetari con più strumenti in circolazione (es. Panama) il campo conserva una breve indicazione congiunta.
- I tre punti più elevati riportano l'altitudine in metri quando disponibile.
- Le colonne delle lingue principali e delle lingue ufficiali sono unificate: vengono mostrate solo lingue con percentuale documentata; le lingue ufficiali di Wikidata sono usate come controllo, senza inventare percentuali.
- ISO alpha-2 e alpha-3 sono uniti nello stesso campo (`XX, XXX`); la colonna ISO numerica è rimossa.
- Le religioni mostrate sono le tre affiliazioni religiose maggiori; la categoria “non affiliati” è esclusa perché non rappresenta una religione.
- Il pulsante aggiorna anche fiumi, laghi, vette, città, compagnie aeree e operatori ferroviari quando le fonti riportano dati strutturati.

## Fonti e metodo
- **Wikidata Query Service**: dati strutturati di capitali, coordinate, città e popolazioni, montagne/vette, fiumi, laghi, governo, fusi, valute, lingue, prefissi, domini e operatori nazionali identificabili. La copertura varia in base alla completezza delle schede e non tutti i Paesi hanno necessariamente tre voci.
- **ONU, World Population Prospects 2024**: età per anno singolo. La media aritmetica ponderata viene calcolata dal sito per il 2026 (proiezione della variante media), non è un'età mediana né una misura censuaria osservata.
- **Pew Research Center / Our World in Data**: quote delle principali affiliazioni religiose, ultimo anno comparabile 2020 (dataset pubblicato nel 2025); stime basate su oltre 2.700 censimenti e indagini e con copertura di 201 Paesi e territori.
- **CIA World Factbook**: archivio mirror per percentuali linguistiche; si tratta di dati storici, non di una serie aggiornata dopo la chiusura del Factbook ufficiale nel febbraio 2026.
- **ONU, World Urbanization Prospects 2025**: riferimento internazionale per confronti urbani. L'interfaccia recupera città e popolazioni da Wikidata; gli anni di riferimento e i confini amministrativi possono differire tra Paesi.
- **UNESCO/WHYMAP** e **WWF Global Lakes and Wetlands Database**: repertori globali di riferimento per i sistemi fluviali e lacustri; i dati per singolo Paese vengono recuperati da Wikidata quando disponibili.
- **IATA** e **UIC**: directory aggiornate per verificare compagnie aeree e imprese ferroviarie. La presenza in tali directory non dimostra da sola che un'impresa sia il vettore di bandiera o l'operatore ferroviario nazionale.

## Licenze e attribuzione
- ONU WPP 2024: attribuzione a UN DESA, Population Division; licenza indicata nei metadati ufficiali.
- Our World in Data: CC BY per l'elaborazione; attribuire Pew Research Center per i dati originali.
- CIA Factbook: contenuti governativi USA in pubblico dominio; `factbook.json` è un archivio mirror di terzi e non è affiliato alla CIA.
- Wikidata: CC0.
- UNESCO, WWF, IATA e UIC: rispettare le condizioni d'uso e di riutilizzo indicate dai rispettivi titolari.

**Version 2.1**

## Affidabilità dell'aggiornamento Wikidata
- La fase Wikidata mostra l'avanzamento delle **6 sotto-query** (dati generali, codici e valute, elementi geografici, vette, città, vettori) invece di rimanere genericamente su `1/4`.
- Ogni richiesta SPARQL ha un timeout del browser di **65 secondi** con `AbortController`, così da lasciare un margine per ricevere risposte vicine al limite del servizio. Wikidata applica comunque un limite server di 60 secondi per query e un tetto di elaborazione per client: una query oltre il limite server può essere terminata prima che scada il timeout del browser.
- La pagina mostra una barra di avanzamento dei quattro gruppi di fonti, la richiesta Wikidata attiva (numero e nome) e il tempo trascorso rispetto al timeout. La barra animata indica attività, non una percentuale di elaborazione fornita da Wikidata.
- Gli errori delle singole sotto-query sono raccolti nel riepilogo finale; i risultati già acquisiti vengono conservati e salvati nel browser anche quando una fase successiva non riesce.
- Il recupero delle religioni usa sia i codici ISO sia il nome dello Stato come chiave di associazione, per tollerare record OWID con codici mancanti o non standard.
- Il download ONU WPP può essere ripetuto una volta in caso di errore di rete; se il browser blocca la richiesta per CORS o per rete, il sito lo segnala esplicitamente.
- Per riprovare, premere di nuovo **Aggiorna tutti i dati**. Il sito non considera più un'attesa di rete illimitata come un aggiornamento in corso.

Data di preparazione: 28 dicembre 2026.
