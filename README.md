# NinjaParts – Ninja-Hindernisse im Preisvergleich

Statische Shop-Website (HTML, CSS, JavaScript ohne Abhängigkeiten) zum Finden und Vergleichen von Ninja-Warrior-Hindernissen. Jedes Hindernis soll maximal **75 €** kosten (Filter ist standardmäßig aktiv).

> Der Kauf findet immer beim jeweiligen externen Händler statt. Diese Seite verkauft nichts selbst.

## Features

- Produktkarten mit günstigstem Preis, Shopname und Preisvergleich (Detailansicht)
- Suche, Kategorien, Filter (Preis von/bis, Anbieter, Verfügbarkeit, „Nur unter 75 €“, „Nur mit geprüftem Preis“)
- Sortierung nach Beliebtheit, Preis und Name
- Merkliste und Sammlung (im Browser gespeichert), Anzeige der Trefferzahl
- Responsives, dunkles Design mit orangem Akzent

## Projektstruktur

| Datei | Inhalt |
|---|---|
| `index.html` | Seitenstruktur |
| `style.css` | Design |
| `script.js` | Filter, Rendering, Merkliste, Modal |
| `products.js` | Produkt- und Preisdaten |

## Starten

Dateien herunterladen und `index.html` im Browser öffnen. Alternativ mit GitHub Pages veröffentlichen (Settings → Pages → Branch `main`, Ordner `/root`).

## Datenquellen und Ehrlichkeit der Preise

Alle Angebote in `products.js` wurden manuell in echten Shops recherchiert:

- **Toroz** – Preise mit Prüfdatum (12.12.2026)
- **x-climb** und **Cali-Cube** – Produkte verlinkt, Preise nicht auslesbar (`price: null`, Anzeige „Preis im Shop“)

Es gibt keine geschätzten oder erfundenen Preise. Preise können sich jederzeit ändern. Maßgeblich ist immer der Preis im Shop.

## Produkte und Preise ergänzen

In `products.js` einen Eintrag in `RAW` hinzufügen:

```js
["Name","Kategorie","🔩","Beschreibung",50,[
  T("toroz-produkt-slug",22,"ab, Varianten"),   // Toroz mit Preis
  X("pfad/zum/x-climb-produkt/a-12345")         // x-climb ohne Preis
]]
```

Eigene Angebote haben die Felder `shop, price, ship, url, checked, available, note`. Der günstigste Preis (inkl. Versand, sofern bekannt) wird automatisch hervorgehoben.

## Live-Preise (optional)

Ein Browser kann fremde Shops nicht zuverlässig selbst abfragen (CORS). Dafür gibt es `loadPrices(url)` in `script.js`. Es lädt JSON von einer eigenen Quelle, z. B. einem kleinen Backend, das die Shops abfragt:

```json
{ "ball-ultra-grip-8-cm": [{ "shop": "Toroz", "price": 22, "ship": 0, "url": "https://…", "checked": "2026-12-12", "available": true }] }
```

Aufruf: `loadPrices("https://dein-server/preise.json")`. Die Schlüssel sind die Produkt-IDs aus `products.js`.

## Lizenz und Haftung

Alle Marken und Shops gehören ihren jeweiligen Inhabern. Dieses Projekt steht in keiner Verbindung zu den genannten Händlern. Keine Gewähr für Preise und Verfügbarkeit.
