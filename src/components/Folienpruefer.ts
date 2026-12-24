// Folienpruefer (E27, lernapps/apps#1502), neu gebaut in lernapps/deutsch-schule-und-beruf.
// Baut aus den Daten eines Themas Folien mit Merkmalen (Textmenge, ganze Sätze, Schriftgröße, Kontrast, passendes Bild,
// Bildquelle, Zahl der Gedanken). Modus „beste“: eine gute Folie unter Folien mit je einem Mangel wählen. Modus
// „stoert“: je Folie das störende Merkmal nennen. Antwort: Zeichenketten je Schlüssel („beste“ oder Foliennummer).

import { fuellen, mischen, zufall } from "./Zufall.ts";

export type Mangel = "menge" | "saetze" | "klein" | "blass" | "bild" | "quelle" | "gedanken";

export interface Thema {
  /** @verbatim */
  id: string;
  titel: string;
  stichworte: string[];
  saetze: string[];
  viele: string[];
  /** @verbatim */
  bild: string;
  /** @verbatim */
  fremdesBild: string;
  doppelTitel: string;
  doppelt: string[];
}

export interface Merkmal {
  /** @verbatim */
  id: string;
  name: string;
  hinweis: string;
}

export interface Texte {
  frageBeste: string;
  frageStoert: string;
  folie: string;
  wahl: string;
  auswahl: string;
  zurWahl: string;
  leer: string;
  /** Mit {n} und {hinweis}. */
  falschBeste: string;
  /** Mit {n}, {gewaehlt} und {hinweis}. */
  falschStoert: string;
  unbeantwortet: string;
  gross: string;
  klein: string;
  dunkel: string;
  blass: string;
  bild: string;
  quelle: string;
  ohneQuelle: string;
}

export interface Props {
  themen: Thema[];
  merkmale: Merkmal[];
  modus: "beste" | "stoert";
  anzahl?: number | undefined;
  /** Die Bildnamen für die Beschreibung, je Kennung. */
  bilder: { id: string; name: string }[];
  quellenzeile: string;
  texte: Texte;
}

export interface Folie {
  titel: string;
  punkte: string[];
  saetze: boolean;
  klein: boolean;
  blass: boolean;
  bild: string;
  quelle: boolean;
  mangel: Mangel | "";
}

export interface Task {
  modus: "beste" | "stoert";
  thema: string;
  folien: Folie[];
}

export type Answer = Record<string, string>;

export function folie(thema: Thema, mangel: Mangel | ""): Folie {
  const gut: Folie = {
    titel: thema.titel,
    punkte: thema.stichworte,
    saetze: false,
    klein: false,
    blass: false,
    bild: thema.bild,
    quelle: true,
    mangel,
  };
  switch (mangel) {
    case "menge":
      return { ...gut, punkte: thema.viele };
    case "saetze":
      return { ...gut, punkte: thema.saetze, saetze: true };
    case "klein":
      return { ...gut, klein: true };
    case "blass":
      return { ...gut, blass: true };
    case "bild":
      return { ...gut, bild: thema.fremdesBild };
    case "quelle":
      return { ...gut, quelle: false };
    case "gedanken":
      return { ...gut, titel: thema.doppelTitel, punkte: thema.doppelt };
    default:
      return gut;
  }
}

export function generate(seed: number, props: Props): Task {
  const next = zufall(seed * 31 + (props.modus === "beste" ? 1 : 7));
  const thema = props.themen[(seed - 1) % props.themen.length] as Thema;
  const anzahl = props.anzahl ?? 3;
  const ids = mischen(
    props.merkmale.map((m) => m.id as Mangel),
    next,
  );
  const maengel: (Mangel | "")[] = props.modus === "beste" ? ["", ...ids.slice(0, anzahl - 1)] : ids.slice(0, anzahl);
  return { modus: props.modus, thema: thema.id, folien: mischen(maengel, next).map((m) => folie(thema, m)) };
}

export const schluessel = (task: Task) =>
  task.modus === "beste" ? ["beste"] : task.folien.map((_, i) => String(i + 1));

const richtig = (task: Task, k: string) =>
  task.modus === "beste"
    ? String(task.folien.findIndex((f) => f.mangel === "") + 1)
    : (task.folien[Number(k) - 1]?.mangel ?? "");

const gueltig = (task: Task, answer: Answer | undefined): answer is Answer =>
  typeof answer === "object" && answer !== null && schluessel(task).every((k) => !!answer[k]);

export function check(task: Task, answer: Answer | undefined): boolean {
  return gueltig(task, answer) && schluessel(task).every((k) => answer[k] === richtig(task, k));
}

export const solution = (task: Task): Answer => Object.fromEntries(schluessel(task).map((k) => [k, richtig(task, k)]));

export function wrong(task: Task): Answer {
  const a = solution(task);
  if (task.modus === "beste") a["beste"] = String((Number(a["beste"]) % task.folien.length) + 1);
  else a["1"] = a["1"] === "klein" ? "blass" : "klein";
  return a;
}

export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (!gueltig(task, answer)) return undefined;
  const k = schluessel(task).find((x) => answer[x] !== richtig(task, x));
  if (k === undefined) return undefined;
  const merkmal = (id: string | undefined) => props.merkmale.find((m) => m.id === id);
  if (task.modus === "beste") {
    const n = Number(answer["beste"]);
    return fuellen(props.texte.falschBeste, { n, hinweis: merkmal(task.folien[n - 1]?.mangel)?.hinweis ?? "" });
  }
  const gewaehlt = merkmal(answer[k]);
  return fuellen(props.texte.falschStoert, {
    n: Number(k),
    gewaehlt: gewaehlt?.name ?? "",
    hinweis: gewaehlt?.hinweis ?? "",
  });
}

export const unanswered = (props: Props, _lang?: string) => props.texte.unbeantwortet;

/** Was auf einer Folie zu sehen ist, ohne Urteil (auch für Screenreader). */
export function beschreibe(f: Folie, props: Props): string {
  const t = props.texte;
  const bild = props.bilder.find((b) => b.id === f.bild)?.name ?? f.bild;
  return [
    `Überschrift „${f.titel}“.`,
    `${f.punkte.join(f.saetze ? " " : "; ").replace(/\.$/, "")}.`,
    `${f.klein ? t.klein : t.gross}, ${f.blass ? t.blass : t.dunkel}.`,
    `${fuellen(t.bild, { bild })}, ${f.quelle ? t.quelle : t.ohneQuelle}.`,
  ].join(" ");
}

export function describe(task: Task, props: Props, _lang?: string): { task: string; solution: string } {
  const t = props.texte;
  const name = (n: number) => fuellen(t.folie, { n });
  return {
    task: [
      task.modus === "beste" ? t.frageBeste : t.frageStoert,
      "",
      ...task.folien.map((f, i) => `- ${name(i + 1)}: ${beschreibe(f, props)}`),
      ...(task.modus === "stoert" ? ["", `${t.zurWahl} ${props.merkmale.map((m) => m.name).join("; ")}`] : []),
    ].join("\n"),
    solution:
      task.modus === "beste"
        ? name(Number(richtig(task, "beste")))
        : task.folien
            .map((f, i) => `${name(i + 1)}: ${props.merkmale.find((m) => m.id === f.mangel)?.name ?? ""}`)
            .join("; "),
  };
}

export const about = {
  task: "Das Kind sieht mehrere Folien zum selben Thema. Entweder wählt es die beste Folie, oder es nennt zu jeder Folie aus einer Liste das Merkmal, das stört. Dann drückt es „Prüfen“.",
  answer: "Die Nummer der besten Folie, oder je Folie ein störendes Merkmal.",
  correct: "Die gewählte Folie hat keinen Mangel, oder jedes gewählte Merkmal ist das, das auf der Folie stört.",
  mistakes: ["Eine Folie mit einem unauffälligen Mangel für gut gehalten oder das falsche Merkmal genannt."],
};
