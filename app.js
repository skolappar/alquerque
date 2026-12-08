/* Alquerque – al-qirq, the jumping game of the Arab world and al-Andalus, in the series
   "Världens spel" (Skolappar). Board graph and captures: hopp-motor.js (shared with Fanorona).
   Points are numbered row * 5 + column, row 0 at the top. Test hook: window.__aq (see README). */
'use strict';
(function () {
  var TEXT = {
    valj: 'Tryck på en sten som du vill flytta.',
    maste: 'Du kan hoppa – då måste du hoppa! Tryck på stenen som ska hoppa.',
    hoppaVart: 'Tryck på den tomma punkten bakom stenen du hoppar över.',
    stegVart: 'Tryck dit den ska – framåt eller åt sidan.',
    hoppaIgen: 'Hoppa igen! Tryck på nästa tomma punkt.',
    inteDin: 'Den stenen är inte din.',
    masteAnnan: 'Du måste hoppa när du kan. Välj en sten som kan hoppa.',
    fast: 'Den stenen kan inte flytta just nu.',
    valjForst: 'Tryck först på en av dina stenar.',
    hoppaOver: 'Hoppa över motståndarens sten till den tomma punkten bakom.',
    bakat: 'Bakåt får man inte gå – bara framåt eller åt sidan.',
    ettSteg: 'Ett steg längs en linje, till en tom punkt.',
    ljusSlut: 'De ljusa stenarna är slut.',
    morkSlut: 'De mörka stenarna är slut.',
    ljusFast: 'De ljusa stenarna kan inte flytta.',
    morkFast: 'De mörka stenarna kan inte flytta.',
    lugnt: 'Ingen har tagit en sten på 40 drag.'
  };
  var E = HOPP.alquerque({ quietLimit: 40, text: TEXT, ord: { en: 'sten', flera: 'stenar' }, maxDepth: 9 });
  var P = E.position;
  var row = function (i) { return Math.floor(i / 5); };
  var start = E.initial().board, bild = [];
  for (var i = 0; i < start.length; i++) if (start[i]) bild.push([i, start[i]]);

  VARLDEN.start({
    id: 'alquerque', hook: '__aq', motor: E,
    ord: { en: 'sten', flera: 'stenar' },
    namn: { 1: 'Ljus', 2: 'Mörk' },
    nivaer: ['snall', 'klurig', 'mastare'],
    visaValbara: true,
    bild: bild,
    farg: { ljus: ['#fffaf0', '#d6c7a6'], mork: ['#4d5c6b', '#18212b'], brade: ['#ecdcbc', '#c6a675'] },
    text: { kottenTanker: 'Hmm … jag tänker.', kottenTog: 'Hopp! Jag tog en av dina stenar.', dinTur: 'Din tur!' },
    lektion: [
      { text: 'Det här är alquerquebrädet. Flytta en av dina stenar ett steg längs en linje – framåt eller åt sidan. Tryck först på stenen, sedan dit den ska.',
        lage: function () { return P([22, 16, 18], [0, 4, 7]); },
        mal: function (m) { return m.takes === 0; },
        bra: 'Bra! Man går ett steg i taget, framåt eller åt sidan – aldrig bakåt.' },
      { text: 'En mörk sten står precis framför din. Hoppa över den till den tomma punkten bakom – då tar du den!',
        hint: [17, 7],
        lage: function () { return P([17, 20], [12, 0, 4]); },
        mal: function (m) { return m.takes > 0; },
        bra: 'Hopp! Stenen du hoppade över är tagen.' },
      { text: 'Ibland kan man hoppa igen direkt efter ett hopp. Då måste man fortsätta! Hoppa två gånger med stenen som lyser.',
        hint: [20],
        lage: function () { return P([20], [16, 6, 4]); },
        mal: function (m) { return m.takes >= 2; },
        bra: 'Två hopp, två stenar! Ett hopp i taget, tills det inte går mer.' },
      { text: 'Om du kan hoppa, så måste du hoppa. Hitta hoppet!',
        lage: function () { return P([24, 15], [10, 2, 4]); },
        mal: function (m) { return m.takes > 0; },
        bra: 'Rätt! Kan man hoppa måste man – det kan motståndaren använda för att lägga en fälla.' },
      { text: 'Man får inte gå bakåt – men man får hoppa bakåt! Hoppa över den mörka stenen bakom din.',
        hint: [7, 17],
        lage: function () { return P([7], [12, 0, 4]); },
        mal: function (m) { return m.takes > 0 && row(m.to) > row(m.from); },
        bra: 'Precis! Hopp får gå åt alla håll.' },
      { text: 'Kotten har bara en sten kvar. Ta den så vinner du!',
        hint: [11],
        lage: function () { return P([11, 23], [6]); },
        mal: function (m, after) { return E.result(after).winner === 1; },
        bra: 'Du vann! Den som tar alla motståndarens stenar – eller stänger in dem så att de inte kan flytta – vinner. Nu kan du spela!' }
    ],
    ursprung: {
      plats: [-4.02, 39.86],
      platsNamn: 'al-Andalus (Spanien) och arabvärlden',
      varldsdel: 'Europa och Mellanöstern',
      ar: { ar: 1283, text: 'Spelboken 1283' },
      tidText: 'En arabisk bok från 900-talet nämner spelet qirkat. På 1280-talet skrevs reglerna ner i Kastilien i Spanien, i kung Alfonso X:s stora bok om spel.',
      osakert: 'Det sägs ofta att damspelet kommer från alquerque. Det är en gissning – forskarna vet inte säkert.',
      fakta: [
        { text: 'Reglerna finns i Libro de los juegos – ”Spelboken” – som kung Alfonso X lät göra på 1280-talet.' },
        { text: 'Namnet alquerque kommer från arabiskans al-qirq.' },
        { text: 'En arabisk bok från 900-talet nämner spelet qirkat – mer än tusen år sedan.' }
      ],
      ord: { ord: 'al-qirq', skrift: 'القرق', lang: 'ar', forklaring: 'Arabiska. Det spanska namnet alquerque kommer från det ordet.', uttal: 'al-kirk' },
      slakt: 'Hoppspelen: Alquerque är släkt med Fanorona på Madagaskar. Kanske också med dam i Europa – men det vet man inte säkert.'
    }
  });
})();
