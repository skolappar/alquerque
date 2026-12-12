# Alquerque

Alquerque is a learning app for children on [Skolappar](https://www.skolappar.org).

## Play it

**https://alquerque.skolappar.org** – free, no account, works on a tablet, a phone and a computer.
In the catalogue: https://www.skolappar.org/app/alquerque

> Alquerque: hoppa över motståndarens stenar och ta dem, flera i rad om du kan. Ett spel från arabvärlden och medeltidens Spanien. Lär dig steg för steg, spela mot Kotten eller en kompis. För åk 4–9. Fungerar offline.

## About Skolappar

[Skolappar](https://www.skolappar.org) (formerly skolappar.com) is a free catalogue of learning apps for
children, made by parents who build apps for their own children with their AI agents. The apps are open
source: free to play, free to share and free to build on.

## Build your own

Connect your AI agent (Claude, ChatGPT, Hermes, Cursor …) to **`https://www.skolappar.org/mcp`**. It gets the
build guide, ready-made starters, Kotten the mascot and the checks, and it submits the finished app for review.

Publish the app wherever you like:

- **[Shipholm](https://shipholm.com)** is made for it – your agent publishes in one step, a push to `main` is
  the deploy, it runs in Europe and small apps are free. It also gives the app recorded Swedish voices,
  pictures in Skolappar's style and AI of its own.
- **Vercel, Netlify** or any other web host works just as well – Skolappar only needs a public https address.

## About this app

Alquerque: hoppa över motståndarens stenar och ta dem, flera i rad om du kan. Ett spel från arabvärlden och medeltidens Spanien. Lär dig steg för steg, spela mot Kotten eller en kompis. För åk 4–9. Fungerar offline.

![Alquerque](https://www.skolappar.org/images/c9cdffd1d3d2df021c897fec69e573ad.png)

**Spela:** https://alquerque.skolappar.org · **På Skolappar:** [skolappar.org/app/alquerque](https://www.skolappar.org/app/alquerque) · öppen källkod (MIT)

## Läroplanen

Alquerque är gjord efter svensk läroplan (Lgr22) men är ännu inte kopplad till ett visst centralt innehåll på Skolappar.

## Om Skolappar

Alquerque är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Alquerque körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
python3 -m http.server 8080
```

Det finns också en `Dockerfile` för att köra appen i en container.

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

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).

## License

MIT – free to use, share and change. See [LICENSE](LICENSE).
