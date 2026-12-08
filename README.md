# Alquerque

Hoppa över motståndarens stenar och ta dem – flera i rad om du kan! Ett spel från arabvärlden och medeltidens Spanien. En app i serien **Världens spel** på Skolappar: lär dig reglerna steg för steg,
spela mot Kotten eller mot en kompis på samma skärm, och se var spelet kommer ifrån.
Adress: https://alquerque.skolappar.org/ (inte publicerad ännu).

Plain HTML/CSS/JS, inget byggsteg, inga externa anrop när appen körs, fungerar offline (`sw.js`).

- `index.html` – sidan: startvy, spelvy och kortet "Var kommer spelet ifrån?"
- `app.js` – det här spelets regeltexter, övning ("Lär dig"), färger och kulturkortets innehåll
- `hopp-motor.js` – regelmotorn (delas med Fanorona: brädgrafen och slagen, `HOPP.alquerque()`)
- `ram.js` – seriens gemensamma ram (bräde i SVG, tryck → drag, Kotten, övning, två spelare, slutruta)
- `ai.js` – Kottens sökning (negamax med alfa-beta), `karta.js` – världskarta och tidslinje
- `stil.css` – seriens utseende, `larare.html` – lärarsidan med Lgr22 och källor
- `kotten.js`, `kotten/`, `sma-ljud.js`, `Dockerfile`, `deploy/nginx.conf` – som i de andra apparna

## Regler (så som appen spelar dem)

- Brädet har 5 × 5 punkter med linjer, också diagonala. Varje spelare har tolv stenar. Ljus börjar.
- Man flyttar en sten ett steg längs en linje till en tom punkt – framåt eller åt sidan, aldrig bakåt.
- Står en motståndarsten bredvid och punkten bakom är tom får man hoppa över den och ta den. Man får hoppa åt alla håll, också bakåt.
- Kan man hoppa igen efter ett hopp måste man fortsätta. Flera hopp i rad tar flera stenar.
- Kan man hoppa måste man hoppa (men man väljer själv vilket hopp).
- Den som tar alla motståndarens stenar, eller lämnar motståndaren utan drag, vinner.
- Har ingen tagit en sten på 40 drag blir det oavgjort.

## Kotten

Snäll (ett drag framåt och ibland ett slumpdrag – går att slå), Klurig (ser motståndarens svar), Mästare (söker djupare i ungefär en sekund).

## Testkrok

```js
__aq.start(mode, level)  // mode 'kotten' | 'tva' | 'lar'; level 'snall' | 'klurig' | 'mastare' (for 'lar': step number)
__aq.fast(true)          // no animations, Kotten answers at once (for tests)
__aq.state()             // screen, mode, turn, board, prefix, busy, over, winner, reason, tut, errs
__aq.legal()             // the legal moves as tap paths (point numbers)
__aq.click(point)        // tap a point
__aq.play(path)          // tap a whole move
__aq.best(depth)         // the best move for the side to move (alpha-beta, no randomness)
__aq.solve()             // play the move the current tutorial step asks for
__aq.next()              // next tutorial step
```

## AI

Texten, reglerna i appen och spelets uppbyggnad skrevs med AI när spelet byggdes och ligger färdiga
i appen. Kotten är en vanlig sökning i webbläsaren. Inget skickas till någon AI när barnet spelar,
inget barns data lämnar enheten och barnet kan därför aldrig få ett oväntat svar.
