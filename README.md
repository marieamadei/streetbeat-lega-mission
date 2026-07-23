# Streetbeat — Lega del Filo d’Oro

Concept site e demo interattiva di **Mission & Care Intelligence**, costruiti a
partire dal Bilancio Sociale 2025 della Fondazione Lega del Filo d’Oro.

## Contenuto

- `/` — presentazione della visione e della proposta Streetbeat;
- `/demo` — Mission Control interattivo con priorità, rischi, opportunità,
  next best actions e assistente Jarvis.

I numeri indicati come pubblici provengono dal Bilancio Sociale 2025. Gli
scenari operativi sono marcati come dimostrativi e non includono dati personali
né raccomandazioni cliniche automatizzate.

## Sviluppo locale

Richiede Node.js `>=22.13.0` e pnpm.

```bash
pnpm install
pnpm run dev
pnpm run build
pnpm run build:pages
pnpm test
```

## Pubblicazione

Il repository è configurato per pubblicare automaticamente su GitHub Pages a
ogni push sul branch `main`.

## Asset

- logo e font Streetbeat: asset ufficiali Streetbeat;
- logo Lega del Filo d’Oro: sito ufficiale della Fondazione;
- immagine hero: Bilancio Sociale 2025 della Fondazione;
- il visual animato definitivo di Jarvis può sostituire il fallback Streetbeat
  già predisposto senza modificare la struttura dell’interfaccia.
