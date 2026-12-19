function stapel(selector, ids) {
  var feld = document.querySelector(selector)
  feld.innerHTML = ''
  for (var i = 0; i < ids.length && i < 3; i++) {
    var id = ids[i]
    feld.innerHTML += '<img src="' + karten[id].bild + '" alt="">'
  }
}

function dashboard() {
  var wert = 0
  var investiert = 0
  var anzahl = 0
  var kartenIds = []
  for (var i = 0; i < sammlung.length; i++) {
    var kauf = sammlung[i]
    kartenIds.push(kauf.id)
    wert += karten[kauf.id].preis * kauf.anzahl
    investiert += Math.round(kauf.preis * 100) * kauf.anzahl
    anzahl += kauf.anzahl
  }
  investiert /= 100
  var differenz = wert - investiert
  var gewinn = document.querySelector('#gewinn')
  gewinn.className = differenz < 0 ? 'minus' : 'plus'
  gewinn.querySelector('strong').textContent = investiert ? prozent(100 * differenz / investiert) : '–'
  gewinn.querySelector('span').textContent = (differenz > 0 ? '+' : '') + euro(differenz)
  document.querySelector('#wert').textContent = euro(wert)
  document.querySelector('#investiert').textContent = euro(investiert)
  document.querySelector('#anzahl').textContent = anzahl
  var beobachtet = Object.keys(watchlist)
  var alarme = 0
  for (var j = 0; j < beobachtet.length; j++) {
    if (watchlist[beobachtet[j]]) alarme++
  }
  document.querySelector('#anzahlWatchlist').textContent = beobachtet.length
  document.querySelector('#anzahlAlarme').textContent = alarme
  stapel('#stapel', kartenIds)
  stapel('#vorschau', beobachtet)
  diagramm()
}

var verlauf = document.querySelector('#verlauf')
var zeitraum = document.querySelector('#zeitraum')
var kerzen = document.querySelector('#kerzen')

function diagramm(id) {
  if (id) {
    document.querySelector('#karte').append(verlauf)
    verlauf.querySelector('h2').textContent = 'Preisentwicklung'
  } else {
    document.querySelector('.links').before(verlauf)
    verlauf.querySelector('h2').textContent = 'Portfolioentwicklung'
  }

  var bestand = id ? [{id: id, anzahl: 1}] : sammlung
  document.querySelector('#diagramm').hidden = !bestand.length
  document.querySelector('#keinVerlauf').hidden = bestand.length > 0
  zeitraum.hidden = !bestand.length
  kerzen.innerHTML = ''
  if (!bestand.length) return

  for (var k = 0; k < zeitraum.children.length; k++) {
    zeitraum.children[k].onclick = function () {
      zeitraum.querySelector('.aktiv').classList.remove('aktiv')
      this.classList.add('aktiv')
      diagramm(id)
    }
  }

  var monate = Number(zeitraum.querySelector('.aktiv').value)
  var tage = monate === 12 ? 365 : monate * 30
  var schwankungen = [0, 1, .6, 2, 1, -2, -1, -3, -1, -1.5, 1, 2, 1, 3, 2, 1, -2, -1, -2, -1, 2, 1, 3, 2, 1, 0, 1, -1, 1, -.5, 0]
  var werte = schwankungen.map(function (schwankung, i) {
    var summe = 0
    for (var j = 0; j < bestand.length; j++) {
      var kauf = bestand[j]
      var karte = karten[kauf.id]
      var start = karte.preis / (1 + karte.trend / 100 * Math.sqrt(monate))
      var preis = start + (karte.preis - start) * i / 30
      summe += kauf.anzahl * preis * (1 + schwankung * Math.sqrt(monate) / 100)
    }
    return summe
  })

  var tief = Math.min.apply(null, werte)
  var hoch = Math.max.apply(null, werte)
  var schritt = Math.ceil((hoch - tief) * 3) / 10
  var min = (hoch + tief) / 2 - 2 * schritt
  var spanne = 4 * schritt
  for (var i = 1; i < werte.length; i++) {
    var start = werte[i - 1]
    var ende = werte[i]
    var kerze = document.createElement('div')
    kerze.className = ende >= start ? 'kerze plus' : 'kerze minus'
    kerze.style.top = 100 - (Math.max(start, ende) - min) / spanne * 100 + '%'
    kerze.style.height = Math.abs(ende - start) / spanne * 100 + '%'
    kerzen.append(kerze)
  }

  function datum(i) {
    var tag = new Date()
    tag.setDate(tag.getDate() - Math.round(tage * (30 - i) / 30))
    return tag.toLocaleDateString('de-DE', {day: 'numeric', month: 'short'})
  }

  var skala = document.querySelector('#skala')
  var daten = document.querySelector('#daten')
  skala.innerHTML = ''
  daten.innerHTML = ''
  for (var i = 4; i >= 0; i--) {
    var wert = min + i * schritt
    skala.innerHTML += '<span>' + wert.toLocaleString('de-DE', {maximumFractionDigits: schritt < 1 ? 2 : 0}) + ' €</span>'
  }
  for (var i = 0; i <= 30; i += 5) {
    daten.innerHTML += '<span>' + datum(i) + '</span>'
  }
}
