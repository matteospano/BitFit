# BitFit

**BitFit** è una web app mobile-first per creare e seguire una scheda di allenamento settimanale, progettata attorno a un formato compatto per salvare, trasferire e condividere la scheda senza account, backend o database remoto.

L'utente può modificare gli esercizi direttamente dal browser, consultare grafici su peso e calorie salvati in locale e condividere la scheda tramite una stringa Base64 URL-safe, un link con hash o un QR Code.

## Demo

Apri `index.html` in un browser moderno, preferibilmente da smartphone.

Il progetto è una demo front-end contenuta in un singolo file HTML. Le librerie per grafici e QR Code vengono caricate tramite CDN, quindi al primo caricamento è necessaria una connessione Internet. La demo include inoltre uno storico mock di 30 giorni per rendere subito esplorabili i grafici.

Una live demo è disponibile anche su:
[codepen.io/editor/matteospano/pen/01a23279-3120-7bb8-9a15-7d9a32f8715a](https://codepen.io/editor/matteospano/pen/01a23279-3120-7bb8-9a15-7d9a32f8715a).

## Funzionalità principali

### Scheda

- Visualizzazione giorno per giorno da lunedì a domenica, con apertura automatica sul giorno corrente del dispositivo.
- Gestione di tre settimane: **Settimana scorsa**, **Settimana corrente** e **Prossima settimana**.
- Creazione e modifica degli esercizi tramite menu a cascata (gruppo muscolare, esercizio, attrezzo, serie, ripetizioni o minuti e peso, livello o velocità).
- Unità contestuali: gli esercizi cardio usano i minuti, mentre gli esercizi di forza usano le ripetizioni.
- Spunta per segnare un esercizio come completato.
- Segnalazione con punto esclamativo rosso sui giorni passati che contengono ancora esercizi non completati.
- Possibilità di spostare a oggi un esercizio non completato appartenente a un giorno passato.
- Copia rapida della scheda nella settimana successiva con azzeramento delle spunte.
- Conferma prima dell'eliminazione di un esercizio, con avviso aggiuntivo se l'esercizio risulta già completato.
- Visualizzazione dei giorni vuoti come **Giorno di riposo**.

### Statistiche

La sezione Statistiche è focalizzata su grafici e indicatori sintetici, senza esporre i dettagli della codifica binaria:

- Grafico delle calorie bruciate per giorno.
- Grafico dell'andamento del peso corporeo.
- Filtri temporali su **7**, **14** o **30** giorni.
- Distinzione visiva tra giornate di allenamento, giorni di riposo e giornata corrente.
- Metriche sintetiche come media delle calorie e giorni attivi, insieme alla registrazione rapida del peso odierno.

Le calorie del giorno si aggiornano in base agli esercizi completati; i dati storici sono salvati in locale e partono da un dataset mock di 30 giorni.

### Condivisione

- Codifica della scheda in una stringa Base64 URL-safe.
- Generazione automatica del QR Code e di un link condivisibile tramite hash URL (`#plan=...`).
- Copia rapida di codice o link e importazione di una scheda ricevuta nella settimana selezionata.
- Nessun login e nessun salvataggio su server.

## Codifica compatta

Ogni esercizio viene rappresentato in **32 bit**, preceduti da un byte di intestazione contenente la versione dello schema e il numero di esercizi.

| Campo | Bit |
|---|---:|
| Giorno della settimana | 3 |
| Gruppo muscolare | 3 |
| Identificativo esercizio | 4 |
| Attrezzo | 3 |
| Serie | 4 |
| Ripetizioni o minuti | 6 |
| Peso, livello o velocità | 8 |
| Completamento | 1 |
| **Totale per esercizio** | **32** |

I nomi di esercizi e attrezzi non viaggiano nel payload: vengono ricostruiti tramite la tassonomia predefinita nell'applicazione. Il byte di versione consente di gestire future evoluzioni del formato.

## Persistenza locale e stima delle calorie

BitFit utilizza `localStorage` per salvare sul dispositivo le schede delle tre settimane, lo stato di completamento degli esercizi, lo storico delle calorie e il peso corporeo. I dati non vengono sincronizzati automaticamente tra dispositivi.

Le calorie sono una **stima dimostrativa** calcolata a partire da gruppo muscolare, serie, ripetizioni o durata, peso o livello e modalità cardio o forza. Non costituiscono una misurazione medica né una stima scientificamente precisa del dispendio energetico.

## Decisioni di design e trade-off

- **Zero backend e zero autenticazione:** riduce l'attrito nella condivisione immediata e azzera i costi server, al costo dell'assenza di sincronizzazione multi-device automatica.
- **Tassonomia predefinita e bit-packing:** mantiene ridotta la dimensione della scheda da condividere via link o QR, richiedendo però un catalogo strutturato e una gestione attenta delle versioni.
- **Separazione tra scheda condivisibile e storico:** il payload di condivisione resta leggero e focalizzato sulla scheda, mentre storico pesi e calorie restano salvati in locale.

## Stack tecnologico

- HTML5
- CSS e Tailwind CSS via CDN
- JavaScript vanilla
- [QRCode.js](https://github.com/davidshimjs/qrcodejs) per la generazione dei QR Code
- [Chart.js](https://www.chartjs.org/) per i grafici
- `localStorage` per la persistenza locale
- Base64 URL-safe e bit-packing per la codifica dei dati

## Struttura del progetto

```text
BitFit/
└── index.html    # interfaccia, logica applicativa, dati mock e codifica
```

## Esecuzione locale

Puoi aprire `index.html` direttamente nel browser oppure avviare un server locale:

```bash
python3 -m http.server 8000
```

Poi visita [http://localhost:8000](http://localhost:8000).

## Stato del progetto e open point

BitFit è un prototipo front-end/demo: non è ancora una PWA installabile né un'app nativa Android/iOS, non prevede sincronizzazione con account e usa una tassonomia definita nel codice.

Tra i principali **open point** da valutare in una fase successiva:

- **Evoluzione della tassonomia e retrocompatibilità:** come gestire nuovi esercizi o gruppi muscolari senza invalidare i QR code generati con versioni precedenti.
- **Densità del QR Code:** definire limiti pratici o ottimizzazioni aggiuntive al crescere del numero di esercizi codificati.
- **Fuso orario e cambio giorno:** gestire eventuali disallineamenti dell'orologio locale o cambi di data durante l'uso.
- **Conflitti in importazione:** definire il comportamento predefinito (sovrascrittura, merge o conferma) quando si importa una scheda su una settimana già popolata.

## Possibile evoluzione

BitFit potrebbe evolvere in un'app mobile leggera, con ingombro e consumo di memoria contenuti, basata su operazioni locali (lettura scheda, consultazione dizionario, aggiornamento dati e calcolo delle stime) senza account o database remoto.

Come ordine di grandezza indicativo dei soli dati in formato JSON, un dizionario di esercizi con valori predefiniti può occupare circa **5–20 KB**, mentre un registro giornaliero di date, calorie e pesi può attestarsi intorno ai **20–30 KB per anno** (con uno storico mensile di pochi KB), a seconda di campi, formattazione e personalizzazioni. Tali stime riguardano esclusivamente i dati e non la dimensione complessiva dell'app.

Tra le evoluzioni ipotizzabili:

- **Personalizzazione del dizionario:** modifica dei valori predefiniti di un esercizio (ad esempio precompilare *6 serie da 5 minuti, livello 10* per il proprio tapis roulant) e aggiunta di attività personalizzate con valore calorico manuale (come *700 kcal* per una partita di calcetto).
- **Generazione on-demand di Base64 e QR:** calcolo della stringa e del QR Code solo all'atto dell'esportazione o condivisione, duplicando e resettando le spunte direttamente sui dati quando si copia una settimana.
- **Backup locale e supporto offline completo:** esportazione/importazione di un backup JSON locale per il cambio dispositivo e caching offline delle risorse per l'uso senza rete.

Le sezioni su stato, open point e possibile evoluzione descrivono ipotesi di sviluppo e limiti attuali, non funzionalità già presenti nella demo.
