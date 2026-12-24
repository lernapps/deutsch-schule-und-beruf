---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 0
failedChecks: { checks-pass: 13, usable-at-360px: 1 }
---

# Plan: deutsch-schule-und-beruf, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-24. Explore, Plan, Code, Commit.*

## Goal

Jugendliche üben Lebenslauf, Anschreiben, Vorstellungsgespräch, Folien und Protokoll an der erfundenen Juna und schreiben je einen eigenen Text, den sie mit einer Checkliste prüfen.

## Key decisions

- Archetyp explainer: jede Form braucht erst Erklärung, dann Übung mit eigenen Komponenten; quiz kann nichts legen, interactive hat keine erklärenden Seiten.
- Einheiten-App `subject: deutsch`, Stränge Schreiben (Kapitel 1, 2, 5) und Sprechen und Zuhören (3, 4), laut Issue lernapps/apps#1502.
- `scope` ja: Die App hat offene Aufgaben (`open-task`), der Tutor soll nur daran urteilen.

## Notes

- Quelle des Auftrags: lernapps/apps#1502, Überblick #488, Gemeinsame Regeln mit Nachträgen 1–6 (Spiegel in app-templates, Branch `konzepte/deutsch`).
- Bausteine: `lebenslauf`, `bewerbungsschreiben`, `bewerbungsgespraech`, `praesentation-mit-folien`, `protokoll` (Karte Deutsch).
- Wiederholungen: `textverarbeitung`, `formeller-brief`, `sprachregister-waehlen`, `referat`, `mitschreiben`.

### Kapitel und Seiten (Entwurf, je Kapitel ein Baustein, Wiederholung am Anfang)
1. Lebenslauf (`lebenslauf`, Strang Schreiben): Rubriken; Reihenfolge und Datum; Prüfen und Überarbeiten. Braucht `textverarbeitung` (recap).
2. Bewerbungsschreiben (`bewerbungsschreiben`, Schreiben): Teile und Form; Inhalt mit Belegen; Prüfen und selbst schreiben. Braucht `formeller-brief` (recap).
3. Vorstellungsgespräch (`bewerbungsgespraech`, Sprechen und Zuhören): Vorbereiten; Antworten; Sprache und Probe. Braucht `sprachregister-waehlen` (recap).
4. Folien (`praesentation-mit-folien`, Sprechen und Zuhören): Merkmale; Folien verbessern und vortragen. Braucht `referat` (recap).
5. Protokoll (`protokoll`, Schreiben): Kopf und Formen; Ergebnisse auswählen und wiedergeben; selbst schreiben. Braucht `mitschreiben` (recap).

### Weg zum Können und typische Fehler
- `lebenslauf`: Angaben in Rubriken legen, Reihenfolge herstellen, Mängel finden. Fehler: Neuestes unten, Unpassendes drin, Lücke, Datumsform uneinheitlich, unseriöse E-Mail.
- `bewerbungsschreiben`: Teile legen, Sätze den Absätzen zuordnen, Behauptung durch Beleg ersetzen, eigenes Anschreiben. Fehler: Floskel, Behauptung ohne Beleg, keine Bitte um Gespräch, Formfehler bei Anrede und Gruß.
- `bewerbungsgespraech`: Vorbereitung dem Fahrplan zuordnen, Antworten und Register wählen, Probegespräch. Fehler: zu locker, zu steif, kein Bezug zum Betrieb.
- `praesentation-mit-folien`: Folien vergleichen, störendes Merkmal benennen, Folie teilen, eigener Vortrag. Fehler: ganze Sätze, zu viel Text, schwacher Kontrast, Bild ohne Zweck oder Quelle.
- `protokoll`: Kopf füllen, Sätze der Mitschrift nach Art wählen, sachlich und indirekt wiedergeben, eigenes Protokoll. Fehler: Nebensache oder Verlauf im Ergebnisprotokoll, Wertung, Rede ungekennzeichnet.

### Umfang
- Drin: die fünf Kapitel des Issues, nur Deutsch, alle Daten erfunden, keine Speicherung, keine Eingabe eigener Daten.
- Draußen: Textverarbeitung bedienen, Referat vorbereiten, Online-Bewerbungsportale (im Issue nicht genannt, guess), Video-Gespräch nur als Hinweis (guess).

### Geöffnete Quellen (2026-12-24)
- Amtliches Regelwerk 2024, https://www.rechtschreibrat.com/regeln-und-woerterverzeichnis/ : Anrede und Grußformel: § 53 (3) und Hinweis zur Zeichensetzung (Komma nach der Anrede üblich; Grußformel meist ohne Zeichen; Ausrufezeichen und Schweizer Form ohne Zeichen kommen vor).
- Bundesagentur für Arbeit: https://www.arbeitsagentur.de/bildung/bewerbung/lebenslauf , …/anschreiben , …/bewerbungsgespraech : Unterschrift „nicht unbedingt notwendig“, Foto „kein Muss mehr“, zuerst das Neueste, Lücken über zwei Monate erklären, Datum TT.MM.JJJJ, seriöse E-Mail-Adresse.
- Nicht geprüft: DIN 5008 (kostenpflichtige Norm), planet-beruf.de (nicht erreichbar).

### Prüfungen (2026-12-24)
- Ganze App (Prüfer als Kind): widersprüchliche Daten zu Juna vereinheitlicht, Leo und Juna backen nicht mehr beide, Sprung zum Praktikum erklärt, Aushang und Personen eingeführt, gleiche Seitentitel unterscheidbar, doppelte Aufgabe in der Selbsteinschätzung ersetzt, Protokoll-Widersprüche behoben.
- Fach (Prüfer als Lehrkraft): fehlende Fehlende im Protokoll, mehrdeutige Mängel (`offen`), Kleinschreibung nach der Anrede, Einstieg mit Betriebsbezug, Sams Klasse und Kontaktdaten, Konjunktiv I/II, Lücke ohne Krankheit, Bildrechte vorsichtiger, triviale Aufgaben ersetzt.
- § 60a UrhG nicht geprüft.

### Fable-Prüfung und Nachprüfungen (2026-12-24)
- Fable fand: richtige Lösungen abgelehnt (Reihenfolge, Lücke), Muster-Anschreiben gegen die eigene Regel, indirekte Rede zu knapp und nie selbst gebildet, kleine Vorräte, Schreibfahrplan zu gleich, Antworten am Wortlaut ablesbar, leichte Fragen nach den schweren.
- Behoben: Paar-Mängel; Fragen „Inhalt“ (Anschreiben) und „Tagesordnung“ (Protokoll); Regeltabellen und Beispiele; offene Zwischenaufgaben; weitere Vorlagen und Runden; Stationen „Sprechen“ und „Probe“; Ablenker und Reihenfolge der Übungen.
- Nachprüfung Fach und Kind: Wertung offener Zeilen, Paar-Mängel bei Lücke, widersprüchliche Daten, Wortlaut; behoben.
- Offen: Vorräte sind fest und endlich, die Person wird nicht aus Listen neu zusammengesetzt; die Folienaufgabe zeigt keine Folie mit zwei Mängeln (Folienpruefer kann das nicht).

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] (skipped: Auftrag und Bausteine stehen im Issue lernapps/apps#1502) Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Orchestrator: Ja zu beiden Punkten. Briefform auf BA, Regelwerk und E20 ohne DIN-Maße (DIN als ungeprüft nennen), Begriffe wie E20. Video-Gespräch als Hinweis, Bewerbungsportale draußen. Foto kein Muss. Lebenslauf und Anschreiben gehören einer ausgedachten Person.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

- Goal: „Teile eines Textes an ihren Platz legen, eine Fassung mit Mängeln prüfen und verbessern, zu einer Situation die angemessene Äußerung wählen, und selbst ein Anschreiben, eine Folie oder ein Protokoll schreiben“ (Issue).
- Learners: Deutsch als Muttersprache, Richtstufe 9-10 (Issue); Stufe steht nicht in App-Texten.
- Model and focus: Vorbilder „Sachlich schreiben“, „Sprache in Gebrauch“, „Argumentieren und diskutieren“ (Auftrag); Schwerpunkt Übungen.
- Hurdles: Behauptung ohne Beleg, zu lockeres Register, überladene Folien, Verlauf im Ergebnisprotokoll (Issue).
- Content: aus dem Issue und den genannten Quellen; alle Personen und Betriebe erfunden.
- Amount: alle 5 Kapitel in der ersten Version.
- Languages: „Nur Deutsch“ (Regeln).
- Look and feel: fixed by the archetype.
- Terms: Fachausdrücke der KMK-Bildungsstandards (Regeln).
- Finding the app: Lebenslauf, Bewerbung Schülerpraktikum, Vorstellungsgespräch, Folien, Protokoll (guess).

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator: Ja zum Plan und zu beiden Punkten. K-02 mit 0, 1 oder 2 Mängeln, Zahl erst nach dem ersten Prüfen. zusatz auch im Übungsmodus, Commit melden. Gespräch: ein Grenzfall 'Was ist deine Schwäche?' ehrlich, weder geschönt noch abwertend. Weiter mit Musterseite rubriken.

### Content method

Anker: Juna (ausgedacht) bewirbt sich um ein Praktikum in der ausgedachten Bäckerei Mondschein (Ansprechperson Frau Mondschein). Alle Daten erfunden, auf jeder Seite als ausgedacht kenntlich. Keine Eingabe eigener Daten, nichts gespeichert.

Seiten (Wiederholung + Inhaltsseiten; jede Inhaltsseite mit mindestens vier Übungen, davon eine Frage als Pflichtübung; je Kapitel am Ende offene Aufgabe mit Checkliste und Musterlösung):
1. `lebenslauf/`: das-brauchst-du (recap textverarbeitung) · rubriken · reihenfolge · pruefen-und-schreiben
2. `anschreiben/`: das-brauchst-du (recap formeller-brief) · teile-und-form · mit-belegen · pruefen-und-schreiben
3. `gespraech/`: das-brauchst-du (recap sprachregister-waehlen) · vorbereiten · antworten · sprache-und-probe
4. `folien/`: das-brauchst-du (recap referat) · folien-pruefen · verbessern-und-vortragen
5. `protokoll/`: das-brauchst-du (recap mitschreiben) · kopf-und-formen · ergebnisse-und-wiedergabe · pruefen-und-schreiben

Muster der Übungen (leicht nach schwer: erkennen, zuordnen/ordnen, Mängel finden, selbst schreiben):
- Legen: `Dokumentlegen` (neu, eigene Komponente). Daten `src/data/dokumente-*.yaml`: Felder (mit Aufgabe für den Leser), Bausteine mit Feld, Datum oder Rang, Ablenker. Der Generator setzt je Seed eine erfundene Person bzw. Sitzung zusammen. Prüft Feld und Reihenfolge; `reason` nennt Feld und Frage der Leserin. Dokumenttypen: Lebenslauf, Anschreiben, Protokollkopf, zwei Folien.
- Folien: `Folienpruefer` (neu). Baut Folien aus Merkmalen (Menge, Sätze/Stichworte, Schriftgröße, Kontrast, Bild, Quelle, Gedankenzahl). Modi: beste Folie wählen; störendes Merkmal je Folie nennen.
- Mängel prüfen: `Checkliste` + `ChecklisteAnzeige` (K-02, Kopie E20 b65d70c): Lebenslauf, Anschreiben, Protokoll mit 0 bis 2 Mängeln.
- Ordnen und Sortieren: `Ordnen`, `Sortieren` (Kopie E20 b65d70c): Sätze des Anschreibens, Register (angemessen, zu locker, zu steif), Ergebnis/Verlauf/Nebensache.
- Weg: `Schreibfahrplan` + `SchreibfahrplanAnzeige` (K-01, Kopie E20 b65d70c). Erweiterung: `zusatz` je Station auch in der Übung (Sprechen, Probe).
- Feste Fragen (single-/multiple-choice, matching): Antworten auf Gesprächsfragen (die ganze Antwort zählt), Proben zum typischen Fehler. Gleich viele Optionen je Frage, Lösungsposition wechselt.
- Offene Aufgaben (`open-task`): Lebenslauf für eine andere erfundene Person außerhalb der App, Anschreiben, Probegespräch mit Partner, drei Folien und Vortrag, Ergebnisprotokoll.

Je Seite (Einstieg · Wechsel · Ergebnis · Geschichte):
- lebenslauf/rubriken: Frage „Was sucht Frau Mondschein zuerst?“ · lesen, legen, zuordnen · Juna-Lebenslauf steht · Juna will das Praktikum
- lebenslauf/reihenfolge: zwei Schulzeiten ordnen · ordnen, Datum prüfen · einheitliche Liste · Juna trägt nach
- lebenslauf/pruefen-und-schreiben: Lebenslauf mit Mängeln · prüfen, planen, schreiben · eigener Text für Leo (ausgedacht) · Junas Lebenslauf geht ab
- anschreiben/teile-und-form: Brief ohne Betreff · legen, Form wählen · Gerüst · Juna schreibt an die Bäckerei
- anschreiben/mit-belegen: „Ich bin teamfähig“ prüfen · sortieren, ersetzen · Belege · Juna sucht Belege
- anschreiben/pruefen-und-schreiben: Entwurf mit Mängeln · prüfen, planen, schreiben · eigenes Anschreiben · Brief geht ab
- gespraech/vorbereiten: Einladung · Schritte ordnen, Stationen · Vorbereitungsplan · Juna ist eingeladen
- gespraech/antworten: Frage „Warum zu uns?“ · Antworten wählen · Antwortmuster · im Büro von Frau Mondschein
- gespraech/sprache-und-probe: „Hey, alles klar?“ · sortieren, Probe · Probegespräch · Juna probt mit einem Partner
- folien/folien-pruefen: zwei Folien · vergleichen, Merkmal nennen · Blick für Folien · Juna berichtet der Klasse
- folien/verbessern-und-vortragen: überladene Folie · verteilen, planen, sprechen · drei eigene Folien · Vortrag
- protokoll/kopf-und-formen: „Wer war da?“ · legen, unterscheiden · fertiger Kopf · Auswertungsstunde
- protokoll/ergebnisse-und-wiedergabe: Mitschrift · auswählen, umformen · sachliche Sätze · Juna führt Protokoll
- protokoll/pruefen-und-schreiben: Protokoll mit Mängeln · prüfen, schreiben · eigenes Protokoll · Abschluss

Was die App nicht kann: eigene Texte und Gespräche nicht bewerten (Selbstkontrolle), keine Maße nach DIN 5008 (ungeprüft).
Neues Kapitel: Ordner in `src/`, Daten in `src/data/`, Komponenten wiederverwenden.

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Komponenten kopieren (Schreibfahrplan, Checkliste, Ordnen, Sortieren, Zufall von E20 b65d70c) und Dokumentlegen bauen, mit Tests
- [x] Musterseite lebenslauf/rubriken: Einstieg, Erklärung, Übungen, Rückmeldungen
<!-- tasks: pattern (2 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Orchestrator: Ja, der Rest folgt diesem Muster, nach zwei Korrekturen (Einstiegsfrage: Ferienjob; Interessen dürfen stehen, passende nach vorn).
- [x] Kapitel 1 Lebenslauf: Wiederholung, reihenfolge, pruefen-und-schreiben
- [x] Kapitel 2 Anschreiben: vier Seiten
- [x] Kapitel 3 Vorstellungsgespräch: vier Seiten
- [x] Folienpruefer bauen und Kapitel 4 Folien: drei Seiten
- [x] Kapitel 5 Protokoll: vier Seiten
- [x] Selbsteinschätzung je Kapitel, README, Tests aller Generatoren über viele Seeds
- [x] Tests für die kopierten Checkliste, Ordnen, Sortieren mit den Daten dieser App
<!-- tasks: pages (7 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [x] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [x] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
      Creator: Orchestrator (Wort des Creators): Alles darf nach den letzten Überarbeitungen nach Fable Review Live gehen
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

Commit; Checkpoints Recherche, Plan, Musterseite und Veröffentlichen bestanden (beantwortet vom Orchestrator, beim letzten mit dem Wort des Creators). PR 1 ist nach main gemergt; den Katalogeintrag machen Mensch und Orchestrator.

### Creator turns after the plan

Keine direkte Nachricht des Menschen. Vom Orchestrator: Musterseite mit zwei Korrekturen, Freigabe zum Veröffentlichen, Auftrag für diesen Nachtrag.

### Where I had to guess

- Online-Bewerbungsportale draußen, Video-Gespräch nur als Hinweis und eine Frage.
- Suchwörter zum Finden der App.
- Briefform ohne Maße nach DIN 5008.
- Fragen „Inhalt“ und „Tagesordnung“ der Checklisten nach dem Wortlaut des Issues selbst formuliert.
