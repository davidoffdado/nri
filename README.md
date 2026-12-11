# Nature Relationship Index

Grafici interattivi su dati Undp (Human Development Report 2026, https://nri.hdr.undp.org/).
Pagina: https://davidoffdado.github.io/nri/

Grafici: David Ruffini.

## Come modificarli

1. In VS Code: File > Apri cartella > `Desktop/In corso/natura_disuguaglianze/sito`.
2. Si modifica solo `index.html`.
3. Anteprima: con l'estensione Live Server, clic destro su `index.html` > Open with Live Server. Aprire il file con doppio clic non funziona, perché il browser non lascia leggere i dati in `dati/` da un file locale.
4. Pubblicazione: pannello Controllo del codice sorgente > messaggio > Commit > Sincronizza modifiche. Dopo circa un minuto la pagina online è aggiornata, e con lei gli iframe già incorporati.

## Dove sono le cose in index.html

- Titoli, sottotitoli e note: nelle `<section class="grafico">`, dentro `<h2>`, `<p class="sub">` e `<p class="nota">`.
- Firma "Grafico: David Ruffini.": la aggiunge il CSS (`section.grafico > p.nota:last-of-type::after`), non va scritta nelle note.
- Colori e font: blocco `:root` in cima. I colori dei grafici sono ripetuti nello script in `const C = { ... }`: se ne cambi uno, cambialo in tutti e due i punti.
- Paesi con l'etichetta nello scatter: `const evid = ...`, con i codici a tre lettere (ITA, FIN...).
- Nomi degli indicatori: `const IND = [ ... ]`.
- Altezze iniziali degli iframe: `const ALTEZZE = { ... }`. Poi l'altezza si adatta da sola (la gestisce `embed.js`).

## Grafici singoli (iframe)

Ogni grafico si apre da solo con `?g=`: `reddito`, `gruppi`, `fragile`, `italia`, `ue`.
Il codice da incollare si copia con il pulsante sotto ogni grafico.

Il codice funziona come quello di Datawrapper: un `<div>` con dentro lo script `embed.js`, che crea l'iframe nel browser. Non si incolla un `<iframe>` diretto perché WordPress del Sole chiude ogni iframe in un `div.embed-container` pensato per YouTube (formato 16:9 fisso), che taglia i grafici. I titoli degli iframe sono in `embed.js`: se cambi un `<h2>`, cambialo anche lì.

Negli iframe lo sfondo è trasparente, quindi si vede il beige del Sole (`#f5e5d5`). Per questo lì la griglia è più scura e gli aloni delle etichette e i contorni dei punti sono beige: vedi `SOLE` nello script e `body.embed:not(.social)` nel CSS. Il tooltip resta bianco.

## Dati

I file in `dati/` non vanno modificati a mano: li genera `4_sito.R` nella cartella del progetto (prima vanno lanciati `1_dati.R` e `3_sensibilita.R`). Dopo averli rigenerati: commit e sincronizza, come sopra.

- `paesi.csv`: 152 paesi con punteggio, posizione, reddito pro capite, appartenenza all'Ue, i sei indicatori (`idx_`) e la posizione in ognuna delle sei versioni senza un indicatore (`s_`).
- `gruppi.csv`: mediane dei quattro gruppi di reddito da 38 paesi.

## Immagini per i social

Con `&social=1` (per esempio `?g=reddito&social=1`) il grafico si apre in un riquadro 540x675, senza menu, pensato per uno screenshot a 2x: 1080x1350, formato 4:5 di Instagram. Le immagini sono in `grafici/social/` nella cartella del progetto. Per rifarle, con la pagina aperta in Live Server, da Git Bash (cambiando la porta se serve):

    "/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" --headless=new --hide-scrollbars --force-device-scale-factor=2 --virtual-time-budget=8000 --window-size=540,675 --screenshot=reddito.png "http://127.0.0.1:5500/?g=reddito&social=1"
