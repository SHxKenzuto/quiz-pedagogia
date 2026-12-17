# Quiz · Storia della Pedagogia

Web app statica per allenarsi all'esame di Storia della Pedagogia (set domande eCampus), in stile quiz patente.

- 285 domande chiuse a risposta multipla (4 opzioni), estratte dai PDF del corso
- Ogni prova: **26 domande**: 24 a crocette e 2 aperte (0–2 punti ciascuna; le crocette si dividono i 26 punti restanti, totale 30), **superata con almeno 18/30**
- Modalità **Esame** (2 ore, tempo esteso DSA, esito alla consegna) e **Allenamento** (correzione immediata)
- Memoria degli errori: le domande sbagliate o saltate escono più spesso (peso 3, max 4; si dimezza a ogni risposta giusta), al massimo 8 per prova, con pulsante "Ripassa solo queste"
- **Domande aperte** (294): si scrive la risposta e la corregge Gemini (gemini-3.5-flash-lite, piano gratuito) tramite il Cloudflare Worker in `worker/`; se non è raggiungibile si usa una correzione a parole chiave
- **Approfondisci**: accanto alla risposta corretta di ogni errore (ripasso e revisione finale). Per le crocette usa le spiegazioni preparate in anticipo in `explanations.json` (con una frase per ogni opzione sbagliata); per le aperte chiede a Gemini dal vivo. **Approfondisci ancora** manda all'AI la spiegazione già letta e chiede contesto, collegamenti ed esempi nuovi

## Correttore (worker/)
Se un modello è sovraccarico o senza quota il Worker passa al successivo: gemini-3.5-flash-lite → gemini-3.1-flash-lite → gemini-2.5-flash-lite → Mistral Small 3.1 su Cloudflare Workers AI (`GEMINI_MODELS` e `WORKERS_AI_MODEL` in `worker/wrangler.toml`).

La chiave Gemini è un segreto del Worker (`npx wrangler secret put GEMINI_API_KEY`), mai nel sito. Deploy: `cd worker && npx wrangler deploy`.
- Filtro per intervallo di lezioni, revisione degli errori, storico delle ultime prove (salvato nel browser)
- Tastiera: `1-4` / `A-D` per rispondere, frecce per spostarsi

## Pubblicazione su GitHub Pages
Settings → Pages → Source: *Deploy from a branch* → `main` / root.
