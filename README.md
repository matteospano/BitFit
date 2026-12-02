# BitFit

**BitFit** è una Progressive Web App (PWA) mobile-first per creare e seguire una scheda di allenamento settimanale. È pensata per l’uso in palestra: si concentra sulla scheda e sui progressi, senza account, funzionalità social o backend. I dati restano sul dispositivo e la scheda può essere condivisa tramite QR Code o link.

## Demo e installazione

- **App live:** [matteospano.github.io/BitFit](https://matteospano.github.io/BitFit/)
- **Prima demo prototipale:** [CodePen](https://codepen.io/editor/matteospano/pen/01a23279-3120-7bb8-9a15-7d9a32f8715a)

La PWA include un manifest e un Service Worker. Può essere aggiunta alla schermata Home dallo smartphone e, dopo il caricamento e la cache delle risorse, usata offline. I dati dell’utente vengono conservati localmente nel browser.

## Funzionalità

### Scheda di allenamento

- **Programmazione settimanale:** visualizzazione giorno per giorno e gestione della settimana scorsa, corrente e successiva. La settimana corrente si apre sul giorno odierno.
- **Avanzamento automatico:** al cambio di settimana, la corrente passa a scorsa e la prossima diventa corrente; la settimana scorsa viene rimossa. L’opzione per copiare automaticamente la nuova settimana successiva è configurabile nelle impostazioni.
- **Programmi guidati:** onboarding con 10 modelli di scheda, selezionabili in base alle informazioni inserite. La scheda può essere rigenerata in seguito conservando lo storico.
- **Esercizi standard e personalizzati:** scelta di gruppo muscolare, esercizio, attrezzo, serie, ripetizioni o minuti e carico/livello. È possibile creare attività personalizzate con nome, categoria, valori e calorie assegnate, ad esempio una partita di calcetto.
- **Unità contestuali:** gli esercizi cardio usano i minuti; quelli di forza usano le ripetizioni.
- **Gestione del completamento:** spunte per gli esercizi, avvisi sui giorni passati incompleti, possibilità di completare retroattivamente e ricalcolo dello storico. Per gli esercizi futuri è disponibile l’azione per anticiparli a oggi.
- **Copia e sicurezza:** copia della scheda nella settimana successiva con spunte azzerate e conferma prima di eliminare un esercizio.

### Statistiche

- Grafici delle calorie giornaliere e dell’andamento del peso corporeo.
- Intervalli selezionabili di 7, 14 o 30 giorni.
- Calorie aggiornate quando si spuntano o modificano esercizi, anche retroattivamente per la settimana corrente.
- Registrazione e modifica rapida del peso odierno.
- Compattamento dello storico oltre i tre mesi: le misurazioni più vecchie vengono aggregate per mese solare, mantenendo la media del peso e il totale delle calorie.

Le calorie sono stime indicative e non misurazioni strumentali.

### Condivisione ed esportazione

- Codifica compatta della scheda in Base64 URL-safe e generazione di QR Code e link condivisibili.
- Importazione di un codice o link nella settimana scelta.
- Esportazione della scheda, dello storico e delle preferenze in un backup JSON locale, con possibilità di ripristinarlo.
- Generazione di un prompt testuale con profilo, pesi recenti e schede della settimana scorsa e corrente, da copiare in una chat AI per chiedere un parere.

La condivisione della scheda non richiede account o server. Il backup JSON è invece disponibile per trasferire o conservare i dati locali.

### Impostazioni

- Tema chiaro o scuro e dimensione del testo.
- Unità metriche o USA.
- Opzione per copiare automaticamente la scheda nella settimana successiva.
- Gestione degli esercizi personalizzati.
- Rigenerazione guidata della scheda e reset dei dati locali.

## Versioni

### v0.4 — Attuale

- Aggiunta la gestione degli esercizi e delle attività personalizzate, con valori e calorie configurabili.
- Aggiunta l’esportazione di un prompt strutturato da usare con un servizio AI.
- Introdotti lo spostamento automatico delle settimane al lunedì e l’opzione di auto-copia della settimana successiva.
- Aggiunto il compattamento mensile delle misurazioni più vecchie di tre mesi.

### v0.3

- Aggiunti il numero di versione nell’interfaccia e il ricalcolo retroattivo delle calorie.
- Aggiunta l’azione per anticipare a oggi gli esercizi dei giorni futuri.

### v0.1–v0.2

- Introdotti onboarding con programmi predefiniti e generazione della scheda.
- Aggiunti impostazioni, supporto PWA, backup JSON e preferenze di visualizzazione e unità.
- Implementati scheda settimanale, statistiche, condivisione via QR e codifica compatta.

## Codifica compatta

La scheda standard usa un formato binario compatto: ogni esercizio è rappresentato in 32 bit e il payload include un byte di intestazione con versione dello schema e numero di esercizi.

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

I valori categoriali sono ricostruiti tramite la tassonomia dell’app. Il formato è versionato per poter distinguere le diverse evoluzioni dello schema.

## Dati e privacy

Le schede, le preferenze, gli esercizi personalizzati, il peso e lo storico delle calorie vengono salvati in `localStorage` sul dispositivo. BitFit non sincronizza questi dati con un account o un server. Per trasferirli su un altro dispositivo si può esportare un backup JSON; la scheda può inoltre essere condivisa tramite il formato compatto.

Lo storico oltre i tre mesi viene compattato al salvataggio: per i mesi più vecchi conserva una voce mensile con il totale delle calorie e il peso medio. Questa operazione riduce la crescita dei dati nel tempo, ma non mantiene il dettaglio delle singole misurazioni aggregate.

## Stack e struttura del progetto

- **Frontend:** HTML5, CSS e JavaScript vanilla; Tailwind CSS caricato via CDN.
- **Grafici:** [Chart.js](https://www.chartjs.org/).
- **QR Code:** [QRCode.js](https://github.com/davidshimjs/qrcodejs).
- **PWA:** Web App Manifest e Service Worker.
- **Persistenza:** `localStorage`; backup locale in JSON.

```text
BitFit/
├── index.html      # interfaccia e logica dell'applicazione
├── manifest.json   # metadati per l'installazione PWA
└── sw.js           # cache delle risorse e supporto offline
```

## Esecuzione locale

Dalla cartella del progetto avvia un server locale:

```bash
python3 -m http.server 8000
```

Apri quindi [http://localhost:8000](http://localhost:8000). Il Service Worker richiede un contesto sicuro: localhost è supportato dai browser per lo sviluppo.

## Possibili miglioramenti — v0.5

Le seguenti idee mantengono il focus sull’uso pratico in palestra e non aggiungono account, social o distrazioni:

1. **Modifica rapida di carico e ripetizioni:** controlli `+` e `−` direttamente sulla scheda o nella card dell’esercizio, per aggiornare i valori tra una serie e l’altra senza riaprire l’intera modale.
2. **Note brevi per esercizio:** una nota facoltativa, limitata a una riga, per dettagli pratici come “sedile altezza 4”, “recupero 90 s” o “attenzione spalla sinistra”. Le note potrebbero apparire nella scheda ed essere incluse nel prompt AI.
3. **Timer di recupero essenziale:** un controllo discreto nell’header per avviare un conto alla rovescia visivo e silenzioso di 60, 90 o 120 secondi, senza lasciare la scheda.

Questi tre punti sono proposte per una versione futura e non sono funzionalità della v0.4.

> **Nota sulle calorie:** i valori calorici sono stime orientative a scopo di monitoraggio personale. Non sostituiscono valutazioni mediche o misurazioni strumentali.
