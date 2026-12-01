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
- Selezione di:
  - gruppo muscolare;
  - esercizio;
  - attrezzo;
  - numero di serie;
  - ripetizioni o minuti;
  - peso, livello o velocità.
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

Le calorie sono una stima dimostrativa, calcolata in base a:

- gruppo muscolare;
- serie;
- ripetizioni o durata;
- peso o livello;
- modalità cardio o forza.

Non deve essere considerata una misurazione medica o una stima scientificamente precisa del consumo energetico.

## Stack tecnologico

- HTML5
- CSS e Tailwind CSS via CDN
- JavaScript vanilla
- [QRCode.js](https://github.com/davidshimjs/qrcodejs) per la generazione dei QR Code
- [Chart.js](https://www.chartjs.org/) per i grafici
- `localStorage` per la persistenza offline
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
- condivisione istantanea offline tra dispositivi;
- dati leggibili anche offline dopo il caricamento iniziale;
- formato compatto e versionabile;
- interfaccia pensata soprattutto per lo smartphone.

Il progetto mostra come un vincolo tecnico — rappresentare una scheda con pochi bit — possa diventare una caratteristica di prodotto: una scheda facile da salvare, trasferire e condividere.

## Stato del progetto

BitFit è un prototipo front-end/demo. Non è ancora una PWA installabile né un'app nativa per Android o iOS. I dati non vengono sincronizzati con un account e la tassonomia degli esercizi è attualmente definita nel codice. Il progetto potrebbe diventare un'app mobile molto leggera e performante.
