# BitFit

**BitFit** è una Progressive Web App (PWA) mobile-first per creare e seguire una scheda di allenamento settimanale. Non richiede account, backend o database remoto: schede, preferenze e storico restano salvati nel browser sul dispositivo.

![Icona BitFit](icon-192.png)

## Demo

- **App live:** [matteospano.github.io/BitFit](https://matteospano.github.io/BitFit/)
- In alternativa, avvia l’app con un server locale:

### Esecuzione locale

Dalla cartella del progetto avvia un server locale:

```bash
python3 -m http.server 8000
```

Apri quindi http://localhost:8000. `localhost` è considerato un contesto sicuro dai browser per lo sviluppo e consente di provare il Service Worker.

## Funzionalità

### Scheda e allenamento

- Gestione delle settimane scorsa, corrente e prossima, con navigazione dal lunedì alla domenica. La settimana corrente si apre sul giorno odierno.
- Creazione e modifica degli esercizi scegliendo gruppo muscolare, esercizio, attrezzo, serie, ripetizioni o minuti e carico/livello.
- Unità contestuali: gli esercizi cardio usano i minuti; quelli di forza usano le ripetizioni.
- Giorni di riposo, spunte di completamento e avviso sui giorni passati ancora incompleti.
- Possibilità di anticipare a oggi un esercizio futuro e di spostare a oggi un esercizio passato non completato.
- Copia della scheda tra settimane e copia di un singolo giorno verso un altro giorno; le spunte vengono azzerate nelle copie.
- Auto-copia configurabile della settimana successiva, eseguita quando la destinazione è vuota.
- Conferma prima di eliminare un esercizio, con avviso specifico se era già stato completato.
- Card degli esercizi in tre colonne: spunta e controlli rapidi del carico, dettagli e note, azioni e stima delle calorie. I controlli e l’azione di spostamento/anticipo sono fruibili anche da mobile.

  > Le calorie sono stime indicative a scopo di monitoraggio personale e non sostituiscono valutazioni mediche o misurazioni strumentali.

### Statistiche

- Grafici delle calorie giornaliere e dell’andamento del peso corporeo, con intervalli selezionabili di 7, 14 o 30 giorni.
- Distinzione visiva tra allenamento, riposo e giornata corrente; indicatori sintetici come media delle calorie e giorni attivi.
- Registrazione e modifica rapida del peso.
- Ricalcolo dello storico delle calorie quando gli esercizi vengono aggiornati, anche retroattivamente.
- Compattazione mensile delle misurazioni più vecchie di tre mesi: per i dati aggregati viene mantenuta la media del peso e il totale delle calorie.

Le calorie sono stime indicative, non misurazioni strumentali né valutazioni mediche.

### Condivisione ed esportazione

- Condivisione della settimana scelta tramite QR Code, link e codice Base64 URL-safe.
- Scelta della settimana da condividere o importare: settimana scorsa, corrente o prossima.
- Il QR Code contiene il link condivisibile con il payload della scheda nell’hash dell’URL (`#plan=...`); il link può essere aperto direttamente oppure il codice può essere copiato e importato nell’app, scegliendo la settimana di destinazione.
- Prompt strutturato da copiare in un servizio AI, disponibile sia da Impostazioni sia dalla scheda Condividi.
- Backup e ripristino locale di schede, storico e preferenze tramite JSON.
- Le note degli esercizi vengono incluse nel prompt AI ma non nel payload compatto QR/Base64. Lo storico di peso e calorie resta locale e non viene incluso nella scheda condivisa.

### Timer

- Timer di recupero visuale e silenzioso, accessibile dal pannello dedicato senza lasciare la scheda.
- Durate selezionabili: 30, 60 e 90 secondi, 3 o 5 minuti. Si può mettere in pausa toccando il conto alla rovescia o azzerare il timer dal pannello.

### Personalizzazione e privacy

- Esercizi e attività personalizzati con valori e calorie configurabili.
- Tema, dimensione del testo e unità di misura configurabili.
- I dati sono conservati localmente tramite `localStorage`: BitFit non sincronizza le informazioni con un account o un server. Per trasferirli su un altro dispositivo si può usare il backup JSON; una scheda può essere trasferita anche con il formato compatto.
- La PWA include manifest e Service Worker. Dopo il caricamento e la cache delle risorse può essere installata e usata offline.

## Versioni

### v1.0 — Attuale

- **Struttura del progetto:** separazione di HTML, CSS e logica JavaScript per rendere le modifiche successive più circoscritte, senza riscrivere l’intero file applicativo.
- **Condividi e prompt AI:** il prompt AI è esposto anche nella scheda Condividi, oltre che nelle Impostazioni, per renderlo più visibile e facile da trovare.
- **Condivisione per settimana:** scelta della settimana da includere nel QR, nel link e nel codice condivisibile. Le settimane nelle tendine sono ordinate cronologicamente.
- **Card degli esercizi:** riorganizzazione in tre colonne con controlli del carico più accessibili e disposizione adatta allo schermo mobile. L’azione per spostare o anticipare un esercizio è accessibile anche al tocco.
- **Copia:** copia di un singolo giorno verso un altro giorno, oltre alla copia della scheda tra settimane; le destinazioni sono presentate in ordine cronologico. La dicitura della copia si adatta alla settimana visualizzata.
- **Auto-copia:** quando attiva, la scheda viene copiata nella prossima settimana se questa è vuota.
- **Timer:** apertura di un pannello dedicato e nuovi preset da 30, 60, 90 secondi, 3 e 5 minuti; pausa e reset dal pannello.
- **Interfaccia:** aggiornamento di etichette e comandi, inclusa la rimozione di “odierno” dall’azione di modifica del peso.

### v0.5 — Rifinitura dell’allenamento

- **Modifica rapida del carico:** controlli − / + direttamente sulla card dell’esercizio per regolare il carico durante l’allenamento senza riaprire la modale. Le calorie dello storico vengono aggiornate dopo la modifica.
- **Note per esercizio:** nota breve, salvata localmente e mostrata nella scheda; può contenere dettagli pratici come la regolazione di una macchina o un promemoria.
- **Prompt AI con note:** le note sono incluse nel testo generato per il servizio AI, ma non nella codifica compatta condivisibile.
- **Timer di recupero:** controllo minimalista nell’header, visuale e silenzioso, con preset da 60, 90 o 120 secondi e comandi di avvio e pausa.
- **Prompt AI in Condividi:** accesso al prompt anche dalla scheda Condividi.

### v0.4 — Esercizi personalizzati, gestione settimanale e storico

- **Esercizi personalizzati:** creazione di esercizi e attività con nome, categoria, valori e calorie assegnate, per esempio un’attività sportiva.
- **Prompt per servizi AI:** generazione di un prompt strutturato con profilo, pesi recenti e schede delle settimane scorsa e corrente, da copiare in una chat AI per chiedere un parere.
- **Avanzamento settimanale:** al cambio di settimana, la settimana corrente passa a scorsa e la prossima diventa corrente; la settimana scorsa viene rimossa. L’auto-copia della scheda nella nuova settimana successiva è configurabile.
- **Compattazione dello storico:** le misurazioni più vecchie di tre mesi vengono aggregate per mese solare, conservando media del peso e totale delle calorie per contenere la crescita dei dati locali.

### v0.3 — Statistiche e gestione retroattiva

- **Grafici:** aggiunti andamento giornaliero delle calorie e andamento del peso corporeo, con intervalli di 7, 14 o 30 giorni.
- **Indicatori e stati:** introdotte la distinzione visiva tra allenamento, riposo e giorno corrente, la media delle calorie e il conteggio dei giorni attivi.
- **Peso:** aggiunta la registrazione rapida del peso odierno.
- **Correzioni retroattive:** le calorie dello storico vengono ricalcolate dopo modifiche agli esercizi completati; è possibile anticipare a oggi gli esercizi pianificati per giorni futuri.
- **Versione nell’interfaccia:** mostrato il numero di versione dell’app.

### v0.1–v0.2 — Fondamenta della scheda e condivisione

- **Onboarding e generazione guidata:** raccolta delle informazioni iniziali e scelta tra programmi predefiniti per creare una scheda, con possibilità di rigenerarla in seguito.
- **Scheda settimanale:** pianificazione da lunedì a domenica, apertura sul giorno corrente, gestione delle settimane scorsa/corrente/prossima e selezione di esercizi per gruppo muscolare e attrezzo.
- **Completamento e sicurezza:** spunte per gli esercizi, avvisi per i giorni passati incompleti, conferma prima dell’eliminazione e copia della scheda con spunte azzerate.
- **Prime statistiche:** visualizzazione delle calorie stimate e registrazione dello storico locale.
- **Impostazioni e backup:** tema, dimensione del testo, unità di misura, backup e ripristino dei dati JSON.
- **Condivisione:** codifica compatta della scheda, generazione di QR Code e link, copia del codice e importazione nella settimana scelta.
- **PWA:** manifest, Service Worker e cache delle risorse per installazione e uso offline dopo il caricamento iniziale.

## Codifica compatta e QR Code

Per condividere una scheda senza inviare nomi lunghi o dati non necessari, BitFit converte ogni esercizio in una rappresentazione binaria compatta. Ogni esercizio occupa **32 bit**; il payload include inoltre un byte di intestazione con la versione dello schema e il numero di esercizi.

| Campo | Bit |
|---|---:|
| Giorno della settimana | 3 |
| Gruppo muscolare | 3 |
| Identificativo dell’esercizio | 4 |
| Attrezzo | 3 |
| Serie | 4 |
| Ripetizioni o minuti | 6 |
| Peso, livello o velocità | 8 |
| Completamento | 1 |
| **Totale per esercizio** | **32** |

I nomi degli esercizi e degli attrezzi non sono ripetuti nel payload: vengono ricostruiti dall’app usando la tassonomia predefinita. Il byte di versione identifica lo schema e consente di distinguere le evoluzioni del formato. La sequenza binaria viene codificata in Base64 URL-safe e incorporata nel link di condivisione come `#plan=...`; il QR Code viene generato a partire da quel link. Così il QR trasporta la scheda senza richiedere un account o un server.

Il formato è pensato per la scheda, non per l’intero archivio: note, preferenze, storico di peso e storico delle calorie non sono inclusi. Per trasferire anche quei dati è disponibile il backup JSON.

## Persistenza e stima delle calorie

`localStorage` conserva sul dispositivo le schede, le preferenze, gli esercizi personalizzati, lo stato degli esercizi e lo storico di peso e calorie. I dati non vengono sincronizzati tra browser o dispositivi.

Le calorie sono stime orientative basate sui dati dell’esercizio (categoria, serie, ripetizioni o durata e carico/livello). Non sostituiscono misurazioni strumentali o valutazioni mediche.

## Stack e struttura del progetto

- **Interfaccia:** HTML5, CSS e JavaScript vanilla; Tailwind CSS caricato via CDN.
- **Grafici:** [Chart.js](https://www.chartjs.org/).
- **QR Code:** [QRCode.js](https://github.com/davidshimjs/qrcodejs).
- **PWA:** Web App Manifest e Service Worker.
- **Persistenza e backup:** `localStorage` e JSON locale.
- **Condivisione compatta:** bit-packing e Base64 URL-safe.

## Possibili miglioramenti — v1.1

- Spiegazione guidata per installare localnlemte il PWA al primo avvio.
- Tabella opzionale per calibrare le calorie al minuto dei macchinari cardio in base a livello o velocità. Se non configurata, resta disponibile la stima automatica.
- Cronologia rapida dei carichi e progressione suggerita.
- Completamento separato delle singole serie.
- Preset del timer associato a ogni esercizio.

