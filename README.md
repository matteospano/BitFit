# BitFit

**BitFit** è una Progressive Web App mobile-first per creare e seguire una scheda di allenamento settimanale senza account, backend o database remoto.

## Demo

- **App live:** https://matteospano.github.io/BitFit/
- Apri `index.html` tramite un server locale o GitHub Pages.

## Funzionalità v0.5

- Schede settimanali scorsa, corrente e prossima.
- Navigazione giorno per giorno, riposo e completamento degli esercizi.
- Controlli rapidi `− / +` per modificare il carico dalla card.
- Note brevi locali per esercizio, incluse nel prompt AI ma non nel payload QR/Base64.
- Timer visuale e silenzioso da 60, 90 o 120 secondi.
- Esercizi personalizzati con calorie dedicate.
- Grafici di calorie e peso corporeo su finestre da 7, 14 o 30 giorni.
- QR Code, link e codice Base64 URL-safe.
- Prompt AI accessibile sia da Impostazioni sia dalla scheda Condividi.
- Tema, backup JSON, compattazione storica e utilizzo offline tramite PWA.

## Versioni

### v0.5 — Attuale

- Modifica rapida del carico dalla card.
- Note brevi per esercizio; esclusione delle note dalla codifica condivisibile.
- Timer minimalista nell’header.
- Prompt AI disponibile anche in Condividi.
- Valore applicativo aggiornato a `0.5`.

### v0.4

- Esercizi personalizzati, prompt AI, shift settimanale, auto-copia e compattazione mensile.

### v0.3

- Ricalcolo retroattivo delle calorie e anticipazione degli esercizi futuri.

### v0.1–v0.2

- Onboarding, PWA, backup, scheda, statistiche e condivisione QR.

## Possibili miglioramenti — v0.6

1. Cronologia rapida dei carichi e progressione suggerita.
2. Completamento separato delle singole serie.
3. Preset del timer associato a ogni esercizio.

## Esecuzione locale

```bash
python3 -m http.server 8000
```

Visita http://localhost:8000.

> Le calorie sono stime indicative e non sostituiscono valutazioni mediche o misurazioni strumentali.
