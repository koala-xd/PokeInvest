function anzeigen() {
  var pfad = location.hash.slice(1).split('/')
  var seite = pfad[0]
  var id = pfad[1]
  if (seite === 'karte' && !Object.prototype.hasOwnProperty.call(karten, id)) {
    seite = 'markt'
  }
  if (seite === 'karte') {
    details(id)
    zeigeAktionen(id)
    diagramm(id)
  }
  if (seite === 'dashboard') dashboard()
  if (seite === 'watchlist') zeigeWatchlist()
  if (seite === 'sammlung') {
    zeigeSammlung()
  }
  var dialog = document.querySelector('dialog[open]')
  if (dialog) {
    dialog.close()
  }
  if (['dashboard', 'sammlung', 'markt', 'karte', 'watchlist'].indexOf(seite) === -1) {
    seite = 'dashboard'
  }

  var bereiche = document.querySelectorAll('section')
  for (var i = 0; i < bereiche.length; i++) {
    var bereich = bereiche[i]
    bereich.hidden = bereich.id !== seite
  }
  var aktiv = seite === 'karte' ? 'markt' : seite
  var links = document.querySelectorAll('nav a')
  for (var i = 0; i < links.length; i++) {
    var link = links[i]
    link.classList.toggle('aktiv', link.hash === '#' + aktiv)
  }
  document.title = document.querySelector('section:not([hidden]) h1').textContent + ' – PokéInvest'
}

window.onhashchange = function () {
  anzeigen()
  window.scrollTo(0, 0)
}
window.onload = function () {
  window.scrollTo(0, 0)
}
anzeigen()
