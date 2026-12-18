var suche = document.querySelector('#suche');
var edition = document.querySelector('#edition');
var treffer = document.querySelector('#treffer');

var editionen = [];
for (var id in karten) {
  var setName = karten[id].set;
  if (editionen.indexOf(setName) === -1) {
    editionen.push(setName);
    edition.add(new Option(setName, setName));
  }
}

function suchen() {
  var begriff = suche.value.toLowerCase().trim();
  treffer.innerHTML = '';
  for (var id in karten) {
    var karte = karten[id];
    var text = karte.name + ' ' + karte.set + ' ' + karte.nummer;
    if (text.toLowerCase().indexOf(begriff) === -1) continue;
    if (edition.value && edition.value !== karte.set) continue;

    treffer.innerHTML +=
      '<a class="box" href="#karte/' + id + '">' +
      '<img src="' + karte.bild + '" alt="">' +
      '<h2>' + karte.name + '</h2>' +
      '<small>' + karte.set + ' · ' + karte.nummer + '</small>' +
      '<strong>' + euro(karte.preis) + '</strong>' +
      '</a>';
  }
  if (!treffer.children.length) {
    treffer.textContent = 'Keine Karte gefunden. Ändere die Suche oder die Edition.';
  }
}

suche.oninput = suchen;
edition.onchange = suchen;
suchen();

function details(id) {
  var karte = karten[id];
  document.querySelector('#karte h1').textContent = karte.name;
  document.querySelector('#bild').src = karte.bild;
  document.querySelector('#infos').innerHTML =
    '<p>' + karte.set + ' · ' + karte.nummer + ' · ' + karte.jahr + ' · ' + karte.seltenheit + '</p>' +
    ' Geschätzter Marktwert ' +
    '<strong>' + euro(karte.preis) + '</strong>' +
    ' <span class="' + (karte.trend < 0 ? 'minus' : 'plus') + '">' + prozent(karte.trend) + '</span> in 30 Tagen' +
    '<p>' + karte.angebote + ' Angebote · Versand ab ' + euro(karte.versand) + '<br>' +
    karte.verkauft + ' Verkäufe in den letzten 30 Tagen</p>';
}
