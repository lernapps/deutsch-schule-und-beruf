---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

## Curriculum

- Lernlandkarte Deutsch (https://lernapps.net/apps/map/deutsch/), KMK-Bildungsstandards Deutsch; Auftrag lernapps/apps#1502.
- Stufe 9-10 nur intern; Titel und Texte der App nennen keine Klassenstufe.
- Einheiten-App `subject: deutsch`: Kapitel 1, 2, 5 Strang Schreiben; 3, 4 Strang Sprechen und Zuhören.

## Competencies

- `lebenslauf`: Ich kann einen tabellarischen Lebenslauf schreiben. Kapitel `lebenslauf`.
- `bewerbungsschreiben`: Ich kann ein Bewerbungsschreiben für ein Praktikum verfassen. Kapitel `anschreiben`.
- `bewerbungsgespraech`: Ich kann mich auf ein Vorstellungsgespräch vorbereiten und mich darin angemessen verhalten. Kapitel `gespraech`.
- `praesentation-mit-folien`: Ich kann Folien so gestalten, dass sie meinen Vortrag unterstützen und nicht ablenken. Kapitel `folien`.
- `protokoll`: Ich kann ein Verlaufs- oder Ergebnisprotokoll einer Unterrichtsstunde oder Sitzung schreiben. Kapitel `protokoll`.

Wiederholt am Kapitelanfang (nicht geübt): textverarbeitung, formeller-brief, sprachregister-waehlen, referat, mitschreiben.

## Content structure

- Je Kapitel: Seite `das-brauchst-du` (recap, höchstens zwei Kontrollfragen), dann Inhaltsseiten.
- Inhaltsseite: `einstieg` (erste Frage vor der Erklärung), `regel` (Prinzip, Beispiel, Gegenbeispiel, typischer Fehler), `uebung` (leicht nach schwer, mindestens vier Übungen, mindestens eine Frage).
- Die letzte Seite jedes Kapitels endet mit einer offenen Aufgabe (`open-task`, Punkte als Checkliste, Musterlösung).
- Gebaut: `lebenslauf` (rubriken, reihenfolge, pruefen-und-schreiben), `anschreiben` (teile-und-form, mit-belegen, pruefen-und-schreiben), `gespraech` (vorbereiten, antworten, sprache-und-probe), `folien` (folien-pruefen, verbessern-und-vortragen), `protokoll` (kopf-und-formen, ergebnisse-und-wiedergabe, pruefen-und-schreiben).
- Junas Daten (überall gleich): geboren 14.03.2012, Ahornweg 5, 12345 Neustadt; Gymnasium Neustadt Klasse 9b seit 08/2022; Zukunftstag Tischlerei Holzwurm 04/2026; Ferienjob Zeitungen 07/2026; backt seit 09/2024 sonntags mit der Oma; Kanu seit 09/2021, Kindergruppe seit 03/2025. Leo kocht (nicht backt), Sam ist die Person der offenen Aufgaben.
- Geschichte: Juna (ausgedacht) bewirbt sich um ein Praktikum in der ausgedachten Bäckerei Mondschein bei Frau Mondschein in Neustadt. Jede Seite kennzeichnet Juna als ausgedacht, wo Daten vorkommen.

## Terminology

- Anrede „du“; in Briefen an Erwachsene „Sie“. Begriffe wie in „Sachlich schreiben“ (Kapitel brief): Absender, Ort und Datum, Empfänger, Betreff, Anrede, Grußformel, Unterschrift.
- Lebenslauf-Rubriken: Persönliche Daten, Schulbildung, Praktika und Erfahrungen, Kenntnisse, Interessen und Engagement.
- Anschreiben = Bewerbungsschreiben (beim ersten Auftreten erklären). Protokoll: Ergebnisprotokoll, Verlaufsprotokoll.
- Daten im Format TT.MM.JJJJ bzw. MM/JJJJ, je Dokument einheitlich.

## Exercise patterns

- Legen (`Dokumentlegen`, Daten `src/data/dokumente-*.yaml`): Bausteine auf Felder; Ablenker „gehört nicht hinein“; in geordneten Feldern Reihenfolge. Beispiel: lebenslauf/rubriken.
- Folien (`Folienpruefer`): beste Folie wählen; störendes Merkmal nennen.
- Mängel prüfen (`Checkliste`, K-02): 0 bis 2 Mängel, Zahl erst nach dem ersten Prüfen.
- Ordnen (`Ordnen`), Sortieren (`Sortieren`).
- Schreibfahrplan (K-01): Karten an vier Stationen; bei Sprechformen steht je Station ein `zusatz` (Station 3 „Sprechen“, 4 „Probe“).
- `Checkliste` zählt Zeilen (Lebenslauf, Brief, Protokoll); Fragen in `checkfragen.yaml` und `checkfragen-protokoll.yaml`.
- Feste Fragen (`single-choice`, `multiple-choice`, `matching`): gleich viele Optionen, Lösungsposition wechselt, Ablenker aus demselben Text.
- Offene Aufgabe (`open-task`).
- Absurde Sätze nur in generierten Übungen, etwa einer von sieben; Erklärungen alltäglich.

## Figures

- SVG selbst gezeichnet (CC0-1.0), mit `alt` und Bildunterschrift; keine Fotos, keine Logos. Eine Figur zeigt nie die Lösung der Übung daneben.

## Sources

- Amtliches Regelwerk 2024 (rechtschreibrat.com): Anrede und Grußformel (§ 53 (3), Hinweis): Komma nach der Anrede üblich, Ausrufezeichen möglich, ohne Zeichen Schweiz; Grußformel meist ohne Zeichen.
- Bundesagentur für Arbeit (arbeitsagentur.de/bildung/bewerbung: lebenslauf, anschreiben, bewerbungsgespraech): Unterschrift nicht unbedingt nötig, Foto kein Muss, Neuestes zuerst, Lücken über zwei Monate erklären, seriöse E-Mail.
- DIN 5008 nicht geprüft: keine Maße, keine Berufung darauf.
- Protokoll: Präsens als übliche Form, nicht als einzige (Issue).

## Adding a chapter or round

- Ordner `src/<kapitel>/` mit `chapter.yaml` und Seiten; in `src/app.yaml` eintragen; Daten in `src/data/`; vorhandene Komponenten verwenden (`Zufall.test.ts` prüft jede Übungskomponente über viele Startwerte); 1 bis 3 ihrer Übungen in `selfAssessment` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt; `npx --no -- lernapps check`; committen.

## Rules learned from mistakes

None yet.
