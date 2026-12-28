# countries-world-atlas
An interactive world atlas featuring 195 countries across six continents, with key geographic, demographic, political, economic, and cultural data. Includes country flags, location maps, searchable tables, and CSV export.

**ATLANTE DEGLI STATI DEL MONDO**

# Atlante degli Stati del mondo

Sito HTML statico e dataset CSV sui 195 Stati del perimetro adottato (193 membri ONU + Santa Sede + Stato di Palestina).

## Correzione aggiornamento fonti (28 dicembre 2026)
- Le query geografiche più pesanti di Wikidata (montagne/fiumi/laghi, città, vettori aerei e ferroviari) vengono divise in blocchi da 15 Stati.
- Se un blocco risponde con HTTP 500/502/503/504 o timeout, il sito lo divide automaticamente in due sotto-blocchi, ripetendo fino al singolo Stato. I risultati dei blocchi già riusciti vengono conservati.
- Le richieste sono serializzate con almeno 1,1 secondi di intervallo per limitare il carico sull'endpoint.
- Il timeout del browser è stato ridotto a 50 secondi: è inferiore al limite server documentato di 60 secondi per query. Allungare il timeout client oltre 60 secondi non aiuta perché il server chiude prima la richiesta.
- L'endpoint predefinito è il nuovo Wikidata Query Service v2 (`query-next.wikidata.org`), con fallback al v1 per errori di compatibilità/endpoint; il v1 rimane disponibile durante la migrazione fino a giugno 2027, ma può subire degrado da febbraio 2027.
- La barra mostra il numero di Stati elaborati nella fase Wikidata e il blocco corrente. Non mostra una percentuale di calcolo interna, perché WDQS non la espone.
- Per l’età media, il sito cerca prima `data/wpp_mean_age_2026.json`, generato dal workflow GitHub incluso. Il workflow scarica il file ufficiale ONU lato server, calcola la media ponderata per età singola e pubblica un JSON leggero sul repository: questo evita il download da 67 MB nel browser e il relativo problema CORS. Se il JSON non è ancora presente, il sito prova comunque il download diretto ONU fino a tre volte; un eventuale `NetworkError` resta distinto dai problemi Wikidata.

## Campi e metodo
- Le **8 città principali comprendono la capitale** (come prima voce).
- La colonna è **Età media (anni)**. Il dato aggiornato viene calcolato come media ponderata della popolazione per età singola da ONU WPP 2024, utilizzando la proiezione al 1° luglio 2026.
- Il fuso orario viene normalizzato in `UTC±HH:MM`.
- La valuta è espressa in italiano e viene ridotta alla valuta corrente principale, quando identificabile.
- I tre punti più elevati riportano l'altitudine in metri quando disponibile.
- Lingue principali e lingue ufficiali sono unificate; vengono mostrate percentuali solo se documentate.
- ISO alpha-2 e alpha-3 sono uniti nello stesso campo (`XX, XXX`); la colonna ISO numerica è rimossa.
- La categoria religiosa “non affiliati” è esclusa perché non rappresenta una religione.

## Fonti e metodo
- **Wikidata Query Service**: dati strutturati di capitali, coordinate, città e popolazioni, montagne/vette, fiumi, laghi, governo, fusi, valute, lingue, prefissi, domini e operatori nazionali identificabili. La copertura varia in base alla completezza delle schede.
- **ONU, World Population Prospects 2024**: popolazione per età singola. La media aritmetica ponderata è calcolata per il 2026 (proiezione della variante media), non è un'età mediana né una misura censuaria osservata.
- **Pew Research Center / Our World in Data**: quote delle principali affiliazioni religiose, ultimo anno comparabile 2020.
- **CIA World Factbook**: archivio mirror per percentuali linguistiche; dati storici, non aggiornati dopo la chiusura del Factbook ufficiale nel febbraio 2026.
- **ONU, World Urbanization Prospects 2025**: riferimento internazionale per confronti urbani; la tabella recupera città e popolazioni da Wikidata, quindi anni e confini possono differire.
- **UNESCO/WHYMAP** e **WWF Global Lakes and Wetlands Database**: repertori globali di riferimento per i sistemi fluviali e lacustri.
- **IATA** e **UIC**: directory di settore; l'adesione non prova automaticamente lo status di vettore di bandiera o operatore nazionale.

## Aggiornamento
1. Pubblicare `index.html` su GitHub Pages e aggiungere al repository anche le cartelle `.github/workflows/` e `scripts/` incluse nel pacchetto.
2. In **Settings → Pages**, imposta una volta la sorgente di pubblicazione su **GitHub Actions**.
3. In GitHub aprire **Actions → Update UN WPP mean-age data → Run workflow** ed eseguire il workflow una prima volta. Il job scarica l’archivio ufficiale ONU lato server, crea `data/wpp_mean_age_2026.json`, lo committa nel repository e pubblica il sito aggiornato. È pianificato anche un controllo mensile.
4. Attendere il completamento del workflow e aprire il sito aggiornato. Da quel momento il browser legge il JSON locale per l’età media, senza scaricare il file compresso da 67 MB.
5. Aprire il sito e premere **Aggiorna tutti i dati**. Il browser deve raggiungere Wikidata, Our World in Data e il mirror CIA; l’età media viene letta dal JSON locale.
6. Controllare il riepilogo: i problemi Wikidata sono indicati per blocco di Stati; eventuali errori Pew/OWID o CIA restano separati. Premere **Scarica CSV corrente** e sostituire il CSV nel repository con quello esportato.

Le celle che restano vuote dopo un aggiornamento indicano che il dato non è stato trovato, non è comparabile o non è pubblicato dalla fonte interrogata: non indicano che il fenomeno non esista. Non vengono stimate percentuali religiose o linguistiche a partire dalle sole lingue ufficiali.

## File aggiuntivi per GitHub Actions
- `.github/workflows/update-wpp-mean-age.yml`: workflow manuale e mensile.
- `scripts/update_wpp_mean_age.py`: scarica il CSV WPP 2024 ufficiale lato server e calcola la media ponderata per età singola per ISO-3.
- `data/wpp_mean_age_2026.json`: generato automaticamente dal workflow dopo la prima esecuzione; non è incluso perché deve essere prodotto direttamente dai dati ONU aggiornati.

## Licenze e attribuzione
- ONU WPP 2024: United Nations, DESA, Population Division; licenza CC BY 3.0 IGO.
- Our World in Data: attribuire Pew Research Center per i dati originali.
- CIA Factbook: `factbook.json` è un archivio mirror di terzi e non è affiliato alla CIA.
- Wikidata: CC0.
- UNESCO, WWF, IATA e UIC: rispettare le condizioni d'uso dei rispettivi titolari.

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
