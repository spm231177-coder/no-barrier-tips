# No Barrier Tipps — Widget

**Ein Knopf für deine Website, der Besuchern die eingebauten Barrierefreiheits-Bordmittel
ihres Geräts zeigt** — Lupe, Vorlesen, Kontrast, Diktat, für Windows, Android, iPhone/iPad und Mac.

> **Das ehrliche Gegenteil eines „Accessibility-Overlays".** Es macht deine Website NICHT
> barrierefrei und behauptet es auch nicht. Es ändert nichts an deiner Seite, trackt nichts,
> lädt nichts nach, setzt keine Cookies — es hilft nur deinen Besuchern, die Werkzeuge zu
> finden, die ihr Gerät ohnehin schon hat. Open Source, damit du das selbst nachlesen kannst.

**13 Sprachen** (Deutsch, Englisch, Türkisch, Französisch, Spanisch, Italienisch, Polnisch,
Russisch, Ukrainisch, Arabisch mit RTL, Mandarin, Hindi, Japanisch) — startet automatisch in der
Systemsprache, umschaltbar direkt im Fenster.

**Barrierefreiheit in der Barrierefreiheit:** Das Fenster selbst hat einen **Vorlesen-Knopf**
(liest die Tipps laut vor) und einen **Größer-Knopf** (Text bis 175 %). Ein Hilfefenster bringt
nichts, wenn man es nicht wahrnehmen kann.

## Einbinden — eine Zeile

Über das schnelle CDN (jsDelivr, weltweit, versioniert):

```html
<script src="https://cdn.jsdelivr.net/gh/spm231177-coder/no-barrier-tips@v1.4.0/nb-tipps.js" defer></script>
```

Der Knopf erscheint unten links. Das war die ganze Installation.

## Optionen

| Attribut | Werte | Standard |
|---|---|---|
| `data-lang` | `auto`, `de`, `en`, `tr`, `fr`, `es`, `it`, `pl`, `ru`, `uk`, `ar`, `zh`, `hi`, `ja` | `auto` (Systemsprache) |
| `data-position` | `bottom-left`, `bottom-right`, `inline` | `bottom-left` |
| `data-color` | jede CSS-Farbe, auch `var(--deine-farbe)` | `#0f766e` |
| `data-label` | eigener Buttontext | Sprach-Standard |

Beispiel — rechts unten, Englisch, in Markenfarbe:

```html
<script src="https://cdn.jsdelivr.net/gh/spm231177-coder/no-barrier-tips@v1.4.0/nb-tipps.js" defer
        data-position="bottom-right" data-lang="en" data-color="#7c3aed"></script>
```

`inline` setzt den Knopf genau an die Stelle des Script-Tags (z. B. in eine Hilfe-Seite).

## Selbst hosten

`nb-tipps.js` herunterladen, auf den eigenen Server legen, die `src` anpassen.
Keine Abhängigkeiten, kein Build, eine Datei.

## Datenschutz

Sendet nichts, lädt nichts nach, setzt keine Cookies, nutzt keinen Speicher.
Läuft vollständig im Browser (Shadow DOM — es verändert deine Seite nicht und
deine Styles verändern das Widget nicht).

## Lizenz

**MIT** — kostenlos, auch für kommerzielle Websites, forken und anpassen erlaubt.

Eine Bitte (keine rechtliche Pflicht): Lass die kleine Nennung im Fußtext des Fensters
(*No Barrier Tipps · Sascha Manke*, verlinkt auf No Barrier) sichtbar. So finanziert sich das
Tool — über Sichtbarkeit, nicht über Geld. Danke.

Sonderwünsche (eigene Sprache, eigene Zusatz-Tipps, White-Label ohne Nennung)?
Kurz melden: [younameit.tv/kontakt](https://younameit.tv/kontakt/)

## Unterstützen

Das Widget ist gratis und bleibt es. Wenn es dir hilft, freue ich mich über einen Kaffee:
**[paypal.me/saschapaulmanke](https://paypal.me/saschapaulmanke)** ♥

## Technik

- Vanilla JS, keine Abhängigkeiten
- Natives `<dialog>`: Tastatur (ESC), Fokus-Führung und Overlay kommen vom Browser
- Tastatur- und Screenreader-tauglich (beschrifteter Button, `aria-label`, Fokus-Rückgabe)

Hinweis: Übersetzungen außer DE/EN sind KI-erstellt; vor breitem Einsatz von
Muttersprachlern prüfen lassen.

—
Ein Werkzeug von **[Sascha Manke / You Name It](https://younameit.tv/no-barrier/)** ·
Teil von *No Barrier No Bullshit* · v1.4.0
