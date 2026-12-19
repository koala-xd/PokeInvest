var watchlist = JSON.parse(localStorage.getItem('pokeWatchlist'))
if (watchlist === null) {
  watchlist = {
    Glurak: {ziel: 450, richtung: 'runter'},
    Pikachu: null
  }
}

var alarm = document.querySelector('#alarm')
var alarmForm = alarm.querySelector('form')
var loeschen = document.querySelector('#loeschen')

function speichern(text) {
  localStorage.setItem('pokeWatchlist', JSON.stringify(watchlist))
  melden(text)
  anzeigen()
}

function beobachten(id) {
  if (id in watchlist) {
    if (watchlist[id] && !confirm('Karte und Preisalarm aus der Watchlist entfernen?')) return
    delete watchlist[id]
    speichern('Aus der Watchlist entfernt')
  } else {
    watchlist[id] = null
    speichern('Zur Watchlist hinzugefügt')
  }
}

function zeigeAktionen(id) {
  var merken = document.querySelector('#beobachten')
  merken.textContent = id in watchlist ? 'Nicht mehr beobachten' : 'Beobachten'
  merken.onclick = function () {
    beobachten(id)
  }
  var knopf = document.querySelector('#alarmKnopf')
  knopf.textContent = watchlist[id] ? 'Alarm bearbeiten' : 'Preisalarm'
  knopf.onclick = function () {
    preisalarm(id)
  }
}

function alarmText() {
  var feld = alarmForm.ziel
  var preis = feld.value && feld.validity.valid ? euro(feld.valueAsNumber) : '…'
  alarmForm.richtung.options[0].text = 'über ' + preis + ' steigt'
  alarmForm.richtung.options[1].text = 'unter ' + preis + ' fällt'
}

alarmForm.ziel.oninput = alarmText

function preisalarm(id) {
  var karte = karten[id]
  document.querySelector('#alarmKarte').textContent = karte.name + ' · ' + euro(karte.preis)
  var eintrag = watchlist[id]
  alarmForm.ziel.value = eintrag && eintrag.ziel != null ? eintrag.ziel : ''
  alarmForm.richtung.value = eintrag && eintrag.richtung != null ? eintrag.richtung : 'hoch'
  loeschen.hidden = !watchlist[id]
  loeschen.onclick = function () {
    watchlist[id] = null
    speichern('Preisalarm gelöscht')
  }
  alarmForm.onsubmit = function (event) {
    event.preventDefault()
    watchlist[id] = {ziel: alarmForm.ziel.valueAsNumber, richtung: alarmForm.richtung.value}
    speichern('Preisalarm in der Watchlist gespeichert')
  }
  alarmText()
  alarm.showModal()
}

function zeigeWatchlist() {
  var liste = document.querySelector('#beobachtet')
  liste.innerHTML = ''
  var ids = Object.keys(watchlist)
  document.querySelector('#keineKarten').hidden = ids.length > 0
  ids.forEach(function (id) {
    var preis = karten[id].preis
    var alarm = watchlist[id]
    var zeile = liste.insertRow()
    zeile.innerHTML =
      '<td>' + kartenLink(id) + '</td>' +
      '<td data-label="Marktwert">' + euro(preis) + '</td>' +
      '<td data-label="Zielpreis">–</td>' +
      '<td><button>' + (alarm ? 'Alarm bearbeiten' : 'Alarm erstellen') + '</button></td>' +
      '<td><button>Entfernen</button></td>'
    if (alarm) {
      var steigt = alarm.richtung === 'hoch'
      var erreicht = steigt ? preis > alarm.ziel : preis < alarm.ziel
      zeile.cells[2].textContent = (steigt ? 'Über ' : 'Unter ') + euro(alarm.ziel)
      var status = document.createElement('small')
      status.textContent = erreicht ? 'Ziel erreicht' : 'Aktiv'
      status.className = 'plus'
      zeile.cells[2].append(document.createElement('br'), status)
    }
    zeile.cells[3].firstChild.onclick = function () {
      preisalarm(id)
    }
    zeile.cells[4].firstChild.onclick = function () {
      beobachten(id)
    }
  })
}
