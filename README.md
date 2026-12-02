# BitFit

**BitFit** è una Progressive Web App (PWA) mobile-first per creare e seguire una scheda di allenamento settimanale. Non richiede account né backend: schede, preferenze e storico restano salvati localmente nel browser.

## Demo

- **App live:** [matteospano.github.io/BitFit](https://matteospano.github.io/BitFit/)
- In alternativa, avvia l’app con un server locale (vedi [Esecuzione locale](#esecuzione-locale)).

## Funzionalità v1.0

### Scheda e allenamento

- Visualizzazione delle settimane scorsa, corrente e prossima, con navigazione per giorno.
- Esercizi standard e personalizzati, giorni di riposo e completamento degli esercizi.
- Card degli esercizi organizzate in tre colonne: spunta e controlli rapidi del carico, dettagli e note, azioni e stima delle calorie.
- Modifica rapida del carico con pulsanti − / +; l’azione per spostare o anticipare un esercizio è accessibile anche da mobile.
- Note brevi locali per esercizio, incluse nel prompt AI ma escluse dal payload condivisibile QR/Base64.
- Copia di una settimana o di un singolo giorno, con scelta della destinazione. L’ordine delle settimane nelle selezioni segue la cronologia.
- Se l’auto-copia è attiva, la scheda viene copiata nella settimana successiva quando questa è vuota.
- Quando si visualizza la settimana scorsa, l’azione di copia indica la settimana corrente come destinazione.

### Timer

- Timer visuale e silenzioso, apribile in un pannello dedicato.
- Durate selezionabili: 30, 60 e 90 secondi, 3 o 5 minuti; pausa toccando il conto alla rovescia e reset dal pannello.

### Statistiche e condivisione

- Grafici di calorie e peso corporeo su intervalli da 7, 14 o 30 giorni.
- QR Code, link e codice Base64 URL-safe per la settimana selezionata.
- Prompt AI accessibile sia da Impostazioni sia dalla scheda Condividi.
- Backup e ripristino dei dati tramite file JSON.

### Personalizzazione e privacy

- Tema e dimensione del testo configurabili.
- Esercizi personalizzati con calorie assegnate; le calorie mostrate sono stime indicative.
- Dati conservati sul dispositivo tramite `localStorage`; BitFit non sincronizza le informazioni con un server.
- Supporto PWA e utilizzo offline dopo il caricamento e la cache delle risorse.

## Versioni

### v1.0 — Attuale

- Esportazione del prompt AI in evidenza anche nella scheda Condividi.
- Riorganizzazione UI card esercizio a tre colonne, controlli rapidi del carico e azione di spostamento/anticipo fruibile da mobile.
- Copia di un giorno verso un altro giorno e miglioramenti alla copia delle settimane.
- QR e condivisione della settimana scelta; selezioni in ordine cronologico.
- Timer in pannello dedicato con preset da 30, 60, 90 secondi, 3 e 5 minuti.
- Aggiornamento delle etichette dell’interfaccia, inclusa la modifica rapida del peso.
- HTML, CSS e logica JavaScript organizzati separatamente per agevolare le modifiche future.

### v0.5

- Modifica rapida del carico dalla card.
- Note brevi per esercizio, riportate nella creazione del prompt AI, esclusione delle note dalla codifica condivisibile.
- Timer minimalista nell’header con preset temporali.

### v0.4

- Aggiunta la gestione degli esercizi e delle attività personalizzate, con valori e calorie configurabili.
- Aggiunta l’esportazione di un prompt strutturato da usare con un servizio AI.
- Introdotti lo spostamento automatico delle settimane al lunedì e l’opzione di auto-copia della settimana successiva.
- Aggiunto il compattamento mensile delle misurazioni più vecchie di tre mesi.

### v0.3

- Grafico delle calorie bruciate per giorno.
- Grafico dell'andamento del peso corporeo.
- Filtri temporali su **7**, **14** o **30** giorni.
- Distinzione visiva tra giornate di allenamento, giorni di riposo e giornata corrente.
- Metriche sintetiche come media delle calorie e giorni attivi, insieme alla registrazione rapida del peso odierno.
- Ricalcolo retroattivo delle calorie e anticipazione degli esercizi futuri.

### v0.1–v0.2

- Onboarding (BitFit è un prototipo front-end/demo), PWA, backup, scheda settimanale, statistiche e condivisione QR.
- Onboarding con programmi predefiniti, prototipo front-end/demo.
- Aggiunti impostazioni, supporto PWA, backup JSON e preferenze di visualizzazione.
- Generazione scheda settimanale, statistiche, condivisione via QR e codifica compatta.

## Possibili miglioramenti — v1.1

- Tabella opzionale per calibrare le calorie al minuto per livello o velocità dei macchinari cardio (tapis roulant, cyclette, vogatore ed ellittica). Se non configurata, resta in uso la stima automatica.
- Cronologia dei carichi e suggerimenti di progressione.
- Completamento separato delle singole serie.
- Preset del timer associato a ciascun esercizio.

## Esecuzione locale

Dalla cartella del progetto avvia un server locale:

```bash
python3 -m http.server 8000
```

Apri quindi http://localhost:8000. `localhost` è considerato un contesto sicuro dai browser per lo sviluppo e consente di provare il Service Worker.

> Le calorie sono stime indicative a scopo di monitoraggio personale e non sostituiscono valutazioni mediche o misurazioni strumentali.
