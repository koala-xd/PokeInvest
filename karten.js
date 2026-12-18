var karten = {
  Piepi: {set: 'Optimale Ordnung', nummer: '030/088', jahr: 2026, seltenheit: 'Häufig',
    preis: 10, trend: 2.1, angebote: 13, verkauft: 8, versand: 1.80},
  Sheinux: {set: 'Optimale Ordnung', nummer: '026/088', jahr: 2026, seltenheit: 'Häufig',
    preis: 9, trend: -4.3, angebote: 22, verkauft: 16, versand: 1.50},
  Parfinesse: {set: 'Optimale Ordnung', nummer: '036/088', jahr: 2026, seltenheit: 'Ungewöhnlich',
    preis: 32, trend: 7.8, angebote: 7, verkauft: 4, versand: 2.20},
  Feelinara: {name: 'Feelinara VMAX', set: 'Drachenwandel', nummer: '075/203', jahr: 2021, seltenheit: 'Selten, VMAX',
    preis: 32, trend: 12.5, angebote: 18, verkauft: 11, versand: 2.50},
  Glurak: {set: 'Evolution', nummer: '011/108', jahr: 2016, seltenheit: 'Selten',
    preis: 500, trend: -2.4, angebote: 5, verkauft: 3, versand: 5.49},
  Pikachu: {set: '151', nummer: '173/165', jahr: 2023, seltenheit: 'Selten, Illustration',
    preis: 220, trend: 14.6, angebote: 12, verkauft: 7, versand: 4.99},
  Evoli: {set: 'Maskerade im Zwielicht', nummer: '188/167', jahr: 2024, seltenheit: 'Selten, Illustration',
    preis: 48, trend: 9.3, angebote: 8, verkauft: 5, versand: 2.20}
};

for (var id in karten) {
  karten[id].name = karten[id].name || id;
  karten[id].bild = 'bilder/' + id + '.webp';
}

function euro(wert) {
  return wert.toLocaleString('de-DE', {style: 'currency', currency: 'EUR'});
}

function prozent(wert) {
  return wert.toLocaleString('de-DE', {maximumFractionDigits: 1, signDisplay: 'exceptZero'}) + ' %';
}
