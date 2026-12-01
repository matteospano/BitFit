# BitFit

**BitFit** è una web app mobile-first per creare e seguire una scheda di allenamento settimanale, con un focus sulla condivisione semplice e compatta dei dati.

La scheda può essere modificata direttamente dal browser, salvata sul dispositivo e condivisa tramite una stringa codificata o un QR Code, senza account, backend o database remoto.

## Demo

Apri `index.html` in un browser moderno, preferibilmente da smartphone.

Il progetto è una demo front-end completamente contenuta in un singolo file HTML. Le librerie grafiche e il generatore QR vengono caricati tramite CDN, quindi al primo caricamento è necessaria una connessione Internet.
Una live demo è disponibile anche su:
[codepen.io/editor/matteospano/pen/01a23279...](https://codepen.io/editor/matteospano/pen/01a23279-3120-7bb8-9a15-7d9a32f8715a).

## Funzionalità principali

### Scheda

- Visualizzazione giorno per giorno da lunedì a domenica.
- Apertura automatica sul giorno corrente del dispositivo.
- Gestione di tre periodi:
  - Settimana scorsa
  - Settimana corrente
  - Prossima settimana
- Aggiunta e modifica degli esercizi tramite menu a cascata.
- Selezione di gruppo muscolare, esercizio, attrezzo, serie, ripetizioni o minuti e peso, livello o velocità.
- Unità contestuali: gli esercizi cardio usano i minuti, mentre gli esercizi di forza usano le ripetizioni.
- Spunta per segnare un esercizio come completato.
- Indicazione dei giorni passati ancora incompleti con un punto esclamativo rosso.
- Possibilità di spostare a oggi un esercizio non completato di un giorno passato.
- Copia rapida della scheda nella settimana successiva, con le spunte azzerate.
- Conferma prima dell'eliminazione di un esercizio, con avviso specifico se era già stato completato.
- I giorni senza esercizi vengono mostrati come **Giorno di riposo**.

### Statistiche

La sezione Statistiche è centrata su grafici e indicatori utili, senza esporre i dettagli tecnici della codifica:

- grafico delle calorie bruciate per giorno;
- grafico dell'andamento del peso corporeo;
- intervalli selezionabili di 7, 14 o 30 giorni;
- distinzione visiva tra allenamento, riposo e giornata corrente;
- media delle calorie e numero di giorni attivi;
- registrazione rapida del peso di oggi.

Le calorie vengono stimate in base agli esercizi completati. I dati storici vengono salvati localmente e la demo include uno storico iniziale mock di 30 giorni, con giornate di allenamento e riposo.

### Condivisione

- Codifica della scheda in una stringa Base64 URL-safe.
- Generazione automatica di un QR Code.
- Creazione di un link condivisibile tramite hash URL (`#plan=...`).
- Copia rapida del codice o del link.
- Importazione di una scheda ricevuta incollando un codice o un link.
- Scelta della settimana in cui importare la scheda.
- Nessun login e nessun salvataggio su server.

## Codifica compatta

Sotto il cofano ogni esercizio viene rappresentato in 32 bit. Il payload contiene inoltre un byte di intestazione con versione dello schema e numero di esercizi.

Il formato attuale usa i bit per rappresentare:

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

I nomi degli esercizi e degli attrezzi non vengono inseriti direttamente nel QR: vengono ricostruiti utilizzando la tassonomia predefinita presente nell'applicazione. Il byte di versione permette di distinguere future evoluzioni del formato.

## Persistenza locale

BitFit usa `localStorage` per mantenere i dati sul dispositivo:

- schede delle tre settimane;
- esercizi e stato di completamento;
- storico delle calorie giornaliere;
- misurazioni del peso corporeo.

La persistenza è locale al browser e non viene sincronizzata tra dispositivi. Per trasferire una scheda si utilizza il codice Base64, il link o il QR Code.

## Stima delle calorie

Le calorie sono una stima dimostrativa, calcolata in base al gruppo muscolare, alle serie, alle ripetizioni o alla durata, al peso o livello e alla modalità cardio o forza.

Non deve essere considerata una misurazione medica o una stima scientificamente precisa del consumo energetico.

## Stack tecnologico

- HTML5
- CSS e Tailwind CSS via CDN
- JavaScript vanilla
- [QRCode.js](https://github.com/davidshimjs/qrcodejs) per la generazione dei QR Code
- [Chart.js](https://www.chartjs.org/) per i grafici
- `localStorage` per la persistenza locale
- Base64 URL-safe e bit-packing per la condivisione compatta

## Struttura del progetto

```text
BitFit/
└── index.html    # interfaccia, logica applicativa, dati demo e codifica
```

## Esecuzione locale

È possibile aprire direttamente `index.html` nel browser. In alternativa, per simulare un normale ambiente web locale:

```bash
python3 -m http.server 8000
```

Poi visita [http://localhost:8000](http://localhost:8000).

## Obiettivi del progetto

BitFit nasce come micro-applicazione pratica e come esercizio di progettazione di una soluzione **stateless**, portabile e a basso attrito:

- niente registrazione;
- non necessita di un backend;
- condivisione istantanea della scheda tramite codice, link o QR;
- dati salvati localmente;
- formato compatto e versionabile;
- interfaccia pensata soprattutto per lo smartphone.

Il progetto mostra come un vincolo tecnico — rappresentare una scheda con pochi bit — possa diventare una caratteristica di prodotto: una scheda facile da salvare, trasferire e condividere.

## Stato del progetto

BitFit è un prototipo front-end/demo. Non è ancora una PWA installabile né un'app nativa per Android o iOS. I dati non vengono sincronizzati con un account e la tassonomia degli esercizi è attualmente definita nel codice.

### Possibile evoluzione: app mobile leggera e personalizzabile

BitFit potrebbe evolvere in un'app mobile progettata per avere un ingombro contenuto e usare poca memoria durante l'esecuzione. Le operazioni principali sarebbero mostrare la scheda, consultare il dizionario degli esercizi, aggiornare i dati locali e calcolare le stime degli esercizi completati. Non servirebbero un account, un database remoto o una sincronizzazione continua.

Anche i dati conservati sul dispositivo sarebbero ridotti. Come ordine di grandezza, il dizionario degli esercizi e dei relativi valori predefiniti potrebbe occupare circa **5–20 KB** in formato JSON. Un registro giornaliero con data, calorie e peso potrebbe occupare circa **20–30 KB per anno** in JSON, a seconda dei campi e della formattazione; uno storico di un mese sarebbe nell'ordine di pochi KB. Sono stime indicative dei soli dati, che dipendono dal formato e dal numero di esercizi e misurazioni personalizzati. Non rappresentano la dimensione totale dell'app, che dipende anche dal codice, dalle immagini, dalle librerie e dalla tecnologia usata per distribuirla.

Una schermata dedicata potrebbe consentire di personalizzare il dizionario: modificare i valori predefiniti di un esercizio (per esempio, impostare tapis roulant a 6 serie da 5 minuti) e aggiungere attività personalizzate. Queste potrebbero avere una stima configurabile o un valore calorico inserito dall'utente, ad esempio una partita di calcetto registrata come 700 kcal. Le calorie inserite o stimate resterebbero indicazioni orientative, non misurazioni precise.

Per evitare lavoro non necessario durante l'uso normale, la stringa Base64 e il QR Code potrebbero essere generati solo quando l'utente sceglie di condividere o esportare la scheda. Copiare una settimana, invece, duplicherebbe direttamente i suoi dati e azzererebbe le spunte senza prima codificarla. In questa possibile evoluzione, la codifica sarebbe un'operazione su richiesta; il prototipo attuale, invece, aggiorna la codifica anche durante il salvataggio e la gestione del link.

Queste sono idee per una possibile evoluzione, non funzionalità già implementate nella demo.
