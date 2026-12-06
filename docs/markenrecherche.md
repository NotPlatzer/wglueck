# Markenrecherche (Aufgabe 3)

Recherche am 06.12.2026 in drei Markendatenbanken; Bewertung, Nizza-Klassen und Ergebnis siehe unten.
Die Zusammenfassung steht auf der Website unter [Über uns](../about.html#nizza)
(Quelle: `src/pages/about.html`).

## Marken der Website

| Marke | Datei |
|---|---|
| Wortbildmarke „WGlück“ | `assets/img/logo-hell.svg`, `assets/img/logo-dunkel.svg` |
| Bildmarke (Haus mit Kleeblatt) | `assets/img/app-icon.svg` |
| Bewegungsmarke | `src/partials/logo-anim.svg` |

## Suchprotokoll

| Nr. | Suchbegriff / Bild | Datenbank | Klassen | Datum | Treffer | Bewertung | Screenshot |
|---|---|---|---|---|---|---|---|
| 1 | WGlück (Marke und Inhaber) | WIPO Madrid Monitor | alle (kein Filter) | 06.12.2026 | 0 | Keine internationale Registrierung mit dem Zeichen „WGlück“ | [Screenshot](markenrecherche/2026-12-06-madrid-monitor-wglueck.png) |
| 2 | WGlück | EUIPO eSearch plus | alle (kein Filter) | 06.12.2026 | 0 | Keine Unionsmarke und keine Anmeldung mit dem Zeichen „WGlück“ | [Screenshot](markenrecherche/2026-12-06-euipo-esearch-wglueck.png) |
| 3 | WGlück (Suchart „Contains“) | TMview | alle (kein Filter) | 06.12.2026 | 0 | Auch in den nationalen Registern (u. a. Österreichisches Patentamt) kein Zeichen, das „WGlück“ enthält | [Screenshot](markenrecherche/2026-12-06-tmview-wglueck.png) |
| 4 | WG Glück (getrennt geschrieben) | EUIPO eSearch plus | alle (kein Filter) | 06.12.2026 | 0 | Keine Unionsmarke „WG Glück“ | [Screenshot](markenrecherche/2026-12-06-euipo-esearch-wg-glueck.png) |
| 5 | WG Glück (Suchart „Contains“) | TMview | alle (kein Filter) | 06.12.2026 | 4 | Treffer sind „AWG – Alle werden glücklich“ (u. a. EUIPO 008845562, DE 306299062) der AWG Allgemeine Warenvertriebs GmbH, nur Klassen 18, 24, 25 (Taschen, Textilien, Bekleidung). Andere Waren, anderes Gesamtzeichen (Slogan mit „AWG“): keine Verwechslungsgefahr mit WGlück in den Klassen 9, 38, 42 | [Screenshot](markenrecherche/2026-12-06-tmview-wg-glueck.png) |
| 6 | WG Glück (Marke und Inhaber) | WIPO Madrid Monitor | alle (kein Filter) | 06.12.2026 | 104 | Die Suche findet vor allem Zeichen, die nur aus „WG“ bestehen, sowie „GLUCK GLUCK“ (US, Klasse 10, gelöscht). Keine Marke verbindet „WG“ und „Glück“. Aktive „WG“-Marken in Klasse 9 (z. B. CZ 1048584, Bildmarke) bestehen nur aus den zwei Buchstaben; „WG“ ist für Wohngemeinschafts-Software beschreibend und prägt das Gesamtzeichen „WGlück“ nicht, daher keine Verwechslungsgefahr. Durchgesehen wurde die erste Ergebnisseite (30 von 104) | [Screenshot](markenrecherche/2026-12-06-madrid-monitor-wg-glueck.png) |
| 7 | Bildmarken Haus + Kleeblatt (Wiener Klassifikation 7, 5) | TMview | 9, 38, 42 | offen | | | |
| 8 | Bewegungsmarken | TMview (Markenform „Bewegungsmarke“) | 9, 38, 42 | offen | | | |

## Nizza-Klassen

Grundlage: Nizza-Klassifikation, Edition-Version 13-2026 (so ausgewählt auf [WIPO NCLPub](https://nclpub.wipo.int/enfr/), abgerufen am 06.12.2026).

| Klasse | Begriff aus der Klassifikation | Begründung |
|---|---|---|
| 9 | „computer software applications, downloadable“ (herunterladbare Computersoftwareanwendungen) | Die App wird aus App Store und Google Play heruntergeladen und auf dem Smartphone installiert. Herunterladbare Software ist eine Ware der Klasse 9. |
| 42 | „software as a service [SaaS]“, „providing online non-downloadable computer software“ | WGlück läuft auch im Browser, ohne Installation. Die Daten der WG liegen auf unseren Servern. Das ist eine Dienstleistung der Klasse 42. |
| 38 | „providing online forums“, „electronic bulletin board services [telecommunications services]“ | Das Schwarze Brett ist eine Kernfunktion: Mitglieder einer WG veröffentlichen dort Ankündigungen und Abstimmungen, die alle anderen Mitglieder sehen. Ein solches elektronisches Brett, über das Inhalte an eine Gruppe übermittelt werden, ist eine Telekommunikationsdienstleistung der Klasse 38. |

Bewusst nicht gewählt:

- **Klasse 35:** Der Webshop verkauft nur das eigene Produkt. Klasse 35 erfasst den Handel mit Waren *anderer*; für den Verkauf eigener Software ist sie nicht nötig. Auch „Ausgaben teilen“ ist keine Buchhaltungsdienstleistung für Dritte, sondern eine Funktion der Software (Klasse 9/42).
- **Klasse 36:** WGlück rechnet nur aus, wer wem wie viel schuldet. Es wird kein Geld überwiesen oder verwaltet, also keine Finanzdienstleistung.

Dieselben drei Klassen gelten für alle drei Marken (Wortbildmarke, Bildmarke, Bewegungsmarke), weil alle für dieselbe App stehen.

## Ergebnis

**In keiner der drei Datenbanken gibt es eine Marke „WGlück“.** Die Suche lief ohne Klassenfilter, gilt also für alle Klassen. TMview umfasst auch die nationalen Register der EU-Staaten, darunter das Österreichische Patentamt. Eine identische ältere Marke, die einer Anmeldung entgegenstehen würde, wurde nicht gefunden.

**Unterscheidungskraft:** „WG“ (Wohngemeinschaft) und „Glück“ sind einzeln gewöhnliche Wörter, „WG“ beschreibt sogar die Zielgruppe. Die Verschmelzung zu „WGlück“, in der das „G“ zu beiden Wörtern gehört, ist aber eine eigene Wortneuschöpfung und beschreibt die Software nicht unmittelbar. Ein absolutes Eintragungshindernis (§ 4 MSchG, Art. 7 UMV) ist daher nicht zu erwarten. Die Bildmarke (Haus mit Kleeblatt-Fenster) verstärkt die Unterscheidungskraft zusätzlich.

**Ähnliche Zeichen (Zeilen 4 bis 6):** Auch die getrennte Schreibweise „WG Glück“ ergibt keine ältere Marke, die WGlück entgegensteht. Die einzigen Treffer mit „glück“ („AWG – Alle werden glücklich“) sind für Taschen, Textilien und Bekleidung eingetragen und unterscheiden sich im Gesamteindruck deutlich. Treffer, die nur aus „WG“ bestehen, sind wegen der beschreibenden Bedeutung von „WG“ nicht verwechselbar.

**Grenzen der Recherche:** Noch offen sind:

1. Bildmarken mit Haus und Kleeblatt (Wiener Klassifikation, Kategorie 7 „Bauwerke“ und Kategorie 5 „Pflanzen“), Zeile 7,
2. Bewegungsmarken: Diese lassen sich in den Datenbanken nicht nach Inhalt durchsuchen, sondern nur über Markenform und Klassen eingrenzen, Zeile 8,
3. die übrigen Ergebnisseiten (31 bis 104) der Suche in Zeile 6.

**Empfehlung:** Die Recherche spricht nicht gegen eine Anmeldung. Vor der Anmeldung sollten die offenen Suchen nachgeholt werden (Zeilen 7 und 8 im Suchprotokoll). Angemeldet wird in den Klassen 9, 38 und 42, zuerst als österreichische Marke beim Österreichischen Patentamt; für Deutschland später als Unionsmarke beim EUIPO, für die Schweiz über das Madrider System.
