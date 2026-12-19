var sammlung = JSON.parse(localStorage.getItem('pokeSammlung'));
if (sammlung === null) {
    sammlung = [
        {id: 'Pikachu', preis: 180, anzahl: 1, zustand: 'Near Mint', datum: '2025-08-03'},
        {id: 'Evoli', preis: 35, anzahl: 1, zustand: 'Excellent', datum: '2025-09-11'},
        {id: 'Parfinesse', preis: 28, anzahl: 1, zustand: 'Near Mint', datum: '2026-04-04'},
        {id: 'Sheinux', preis: 7, anzahl: 1, zustand: 'Mint', datum: '2026-05-21'}
    ];
}

var kauf = document.querySelector('#kauf');
var formular = kauf.querySelector('form');
var timer;

function melden(text) {
    var feld = document.querySelector('#meldung');
    feld.textContent = text;
    clearTimeout(timer);
    timer = setTimeout(function () {
        feld.textContent = '';
    }, 3500);
}

function kaufOeffnen() {
    var id = location.hash.split('/')[1];
    formular.reset();
    formular.datum.max = new Date().toLocaleDateString('sv-SE');
    formular.datum.value = formular.datum.max;
    document.querySelector('#auswahl').textContent = karten[id].name;
    kauf.showModal();
}

function kaufSpeichern(event) {
    event.preventDefault();
    var id = location.hash.split('/')[1];
    sammlung.unshift({
        id: id,
        preis: formular.preis.valueAsNumber,
        anzahl: formular.anzahl.valueAsNumber,
        datum: formular.datum.value,
        zustand: formular.zustand.value
    });
    localStorage.setItem('pokeSammlung', JSON.stringify(sammlung));
    kauf.close();
    location.hash = 'sammlung';
    melden(karten[id].name + ' zur Sammlung hinzugefügt');
}

document.querySelector('#hinzufuegen').onclick = kaufOeffnen;
formular.onsubmit = kaufSpeichern;

function kartenLink(id) {
    var karte = karten[id];
    return '<a href="#karte/' + id + '"><img src="' + karte.bild + '" alt="">' + karte.name + '</a>';
}

function zeigeSammlung() {
    var tabelle = document.querySelector('#bestand');
    tabelle.innerHTML = '';
    document.querySelector('#leer').hidden = sammlung.length > 0;
    sammlung.forEach(function (kauf, index) {
        var zeile = tabelle.insertRow();
        zeile.innerHTML =
            '<td>' + kartenLink(kauf.id) + '</td>' +
            '<td data-label="Anzahl">' + kauf.anzahl + '</td>' +
            '<td data-label="Kaufpreis je Karte"><span>' + euro(kauf.preis) + '<br><small>' + kauf.datum.split('-').reverse().join('.') + '</small></span></td>' +
            '<td data-label="Marktwert je Karte">' + euro(karten[kauf.id].preis) + '</td>' +
            '<td data-label="Zustand"></td>' +
            '<td><button>Entfernen</button></td>';
        zeile.cells[4].textContent = kauf.zustand;
        zeile.querySelector('button').onclick = function () {
            if (!confirm(kauf.anzahl + ' × ' + karten[kauf.id].name + ' aus der Sammlung entfernen?')) return;
            sammlung.splice(index, 1);
            localStorage.setItem('pokeSammlung', JSON.stringify(sammlung));
            zeigeSammlung();
        };
    });
}
