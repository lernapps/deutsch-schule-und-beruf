// Die Logik von Dokumentlegen.vue (E27, lernapps/apps#1502): Bausteine auf die Felder eines leeren Blatts legen.
// Eine Vorlage hat Felder und Bausteine. Jeder Baustein kennt sein Feld (leer: gehört nicht hinein), in geordneten
// Feldern seinen Rang (kleiner steht oben; gleiche Ränge dürfen tauschen). `gruppe` fasst Fassungen zusammen, von
// denen eine Aufgabe eine wählt. Antwort: je Feld die Kennungen in der gelegten Folge, dazu `raus`.

import { fuellen, mischen, zufall } from "./Zufall.ts";

export const RAUS = "raus";

export interface Feld {
  /** @verbatim */
  id: string;
  name: string;
  /** Die Frage, die dieses Feld für die Leserin beantwortet. */
  frage: string;
  /** Die Reihenfolge im Feld zählt. */
  geordnet?: boolean | undefined;
  /** Die Frage, die bei falscher Reihenfolge hilft, ohne die Lösung zu nennen. */
  ordnung?: string | undefined;
  /** Wie viele Bausteine dieses Feld in einer Aufgabe bekommt; ohne: alle. */
  anzahl?: number | undefined;
}

export interface Baustein {
  /** @verbatim */
  id: string;
  text: string;
  /** Die Kennung des Feldes; leer oder ohne: gehört nicht hinein. @verbatim */
  feld?: string | undefined;
  rang?: number | undefined;
  /** Weitere Felder, die ebenfalls richtig sind. @verbatim */
  auch?: string[] | undefined;
  /** Warum dieser Baustein dort steht oder nicht hineingehört, ohne die Lösung zu nennen. */
  hinweis: string;
  /** @verbatim */
  gruppe?: string | undefined;
}

export interface Vorlage {
  /** @verbatim */
  id: string;
  auftrag: string;
  felder: Feld[];
  bausteine: Baustein[];
  /** Wie viele Bausteine ohne Feld eine Aufgabe dazu bekommt. */
  ablenker?: number | undefined;
}

export interface Texte {
  aufgabe: string;
  bank: string;
  raus: string;
  rausFrage: string;
  hierhin: string;
  hoch: string;
  runter: string;
  gelegt: string;
  zurueck: string;
  leer: string;
  /** Rückmeldungen mit {karte}, {feld}, {frage}, {hinweis}. */
  falsch: string;
  falschRaus: string;
  fehltRaus: string;
  ordnung: string;
  unbeantwortet: string;
}

export interface Props {
  vorlagen: Vorlage[];
  /** Die Vorlagen dieser Übung, durch Komma getrennt; leer: alle. @verbatim */
  auswahl?: string | undefined;
  texte: Texte;
}

export interface Task {
  vorlage: string;
  karten: string[];
  /** Je Karte das richtige Feld, `raus` für Ablenker. */
  richtig: Record<string, string>;
  rang: Record<string, number>;
  geordnet: string[];
  auch: Record<string, string[]>;
}

export type Answer = Record<string, string[]>;

export function vorlageVon(props: Props, id: string): Vorlage | undefined {
  return props.vorlagen.find((v) => v.id === id);
}

export function generate(seed: number, props: Props): Task {
  const next = zufall(seed);
  const nur = (props.auswahl ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const vorlagen = nur.length === 0 ? props.vorlagen : props.vorlagen.filter((v) => nur.includes(v.id));
  // reihum, damit auch die ersten Nummern alle Vorlagen zeigen
  const vorlage = vorlagen[(seed - 1) % vorlagen.length] as Vorlage;
  const proGruppe = new Map<string, Baustein[]>();
  for (const b of vorlage.bausteine) {
    const k = b.gruppe ?? b.id;
    proGruppe.set(k, [...(proGruppe.get(k) ?? []), b]);
  }
  const eine = [...proGruppe.values()].map((g) => g[Math.floor(next() * g.length)] as Baustein);
  const gewaehlt: Baustein[] = [];
  for (const f of vorlage.felder) {
    const hier = mischen(
      eine.filter((b) => b.feld === f.id),
      next,
    );
    gewaehlt.push(...hier.slice(0, f.anzahl ?? hier.length));
  }
  gewaehlt.push(
    ...mischen(
      eine.filter((b) => !b.feld),
      next,
    ).slice(0, vorlage.ablenker ?? 2),
  );
  const richtig = Object.fromEntries(gewaehlt.map((b) => [b.id, b.feld || RAUS]));
  const rang = Object.fromEntries(gewaehlt.map((b) => [b.id, b.rang ?? 0]));
  const karten = mischen(
    gewaehlt.map((b) => b.id),
    next,
  );
  return {
    vorlage: vorlage.id,
    karten,
    richtig,
    rang,
    geordnet: vorlage.felder.filter((f) => f.geordnet).map((f) => f.id),
    auch: Object.fromEntries(gewaehlt.filter((b) => b.auch).map((b) => [b.id, [...(b.auch as string[])]])),
  };
}

/** In welchem Feld liegt die Karte? */
export function ort(answer: Answer, karte: string): string | undefined {
  return Object.keys(answer).find((f) => answer[f]?.includes(karte));
}

const passt = (task: Task, karte: string, feld: string | undefined) =>
  feld !== undefined && (feld === task.richtig[karte] || (task.auch[karte] ?? []).includes(feld));

/** Die Karte, die in einem geordneten Feld zu weit oben steht. */
function zuFrueh(task: Task, folge: string[]): string | undefined {
  return folge.find((id, i) => folge.slice(i + 1).some((s) => (task.rang[s] ?? 0) < (task.rang[id] ?? 0)));
}

export function check(task: Task, answer: Answer | undefined): boolean {
  if (typeof answer !== "object" || answer === null) return false;
  const gelegt = Object.values(answer).flat();
  if (gelegt.length !== task.karten.length) return false;
  if (!task.karten.every((id) => passt(task, id, ort(answer, id)))) return false;
  return task.geordnet.every((f) => zuFrueh(task, answer[f] ?? []) === undefined);
}

export function solution(task: Task): Answer {
  const a: Answer = {};
  const sortiert = [...task.karten].sort((x, y) => (task.rang[x] ?? 0) - (task.rang[y] ?? 0));
  for (const id of sortiert) (a[task.richtig[id] ?? RAUS] ??= []).push(id);
  return a;
}

export function wrong(task: Task): Answer {
  const a = solution(task);
  const erste = task.karten[0] as string;
  const von = task.richtig[erste] as string;
  const nach = [RAUS, ...Object.values(task.richtig)].find((f) => !passt(task, erste, f)) ?? RAUS;
  a[von] = (a[von] ?? []).filter((id) => id !== erste);
  a[nach] = [...(a[nach] ?? []), erste];
  return a;
}

export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (typeof answer !== "object" || answer === null) return undefined;
  const vorlage = vorlageVon(props, task.vorlage);
  if (vorlage === undefined) return undefined;
  const baustein = (id: string) => vorlage.bausteine.find((b) => b.id === id);
  const falsch = task.karten.find((id) => !passt(task, id, ort(answer, id)));
  if (falsch !== undefined) {
    const nach = ort(answer, falsch);
    if (nach === undefined) return undefined;
    const b = baustein(falsch);
    const feld = vorlage.felder.find((f) => f.id === nach);
    const vorlageText =
      nach === RAUS
        ? props.texte.fehltRaus
        : task.richtig[falsch] === RAUS
          ? props.texte.falschRaus
          : props.texte.falsch;
    return fuellen(vorlageText, {
      karte: (b?.text ?? falsch).replace(/\.$/, ""),
      feld: feld?.name ?? "",
      frage: feld?.frage ?? "",
      hinweis: b?.hinweis ?? "",
    });
  }
  const feld = vorlage.felder.find((f) => f.geordnet && zuFrueh(task, answer[f.id] ?? []) !== undefined);
  if (feld === undefined) return undefined;
  return fuellen(props.texte.ordnung, { feld: feld.name, hinweis: feld.ordnung ?? "" });
}

export function unanswered(props: Props, _lang?: string): string {
  return props.texte.unbeantwortet;
}

export function describe(task: Task, props: Props, _lang?: string): { task: string; solution: string } {
  const vorlage = vorlageVon(props, task.vorlage);
  // E-Mail-Adressen mit „(at)“, damit sie im Text ohne JavaScript kein Link werden.
  const text = (id: string) => (vorlage?.bausteine.find((b) => b.id === id)?.text ?? id).replace("@", " (at) ");
  const felder = [...(vorlage?.felder ?? []), { id: RAUS, name: props.texte.raus }];
  const loesung = solution(task);
  return {
    task: [
      vorlage?.auftrag ?? "",
      "",
      `${felder.map((f) => f.name).join(" · ")}`,
      "",
      ...task.karten.map((id) => `- ${text(id)}`),
    ].join("\n"),
    solution: felder
      .filter((f) => loesung[f.id])
      .map((f) => `- **${f.name}:** ${(loesung[f.id] ?? []).map(text).join(" / ")}`)
      .join("\n"),
  };
}

export const about = {
  task: "Ein leeres Blatt hat benannte Felder, darunter liegen Bausteine. Das Kind tippt einen Baustein an und wählt dann ein Feld oder „gehört nicht hinein“; in manchen Feldern ordnet es mit Pfeilknöpfen. Dann drückt es „Prüfen“.",
  answer: "Je Baustein ein Feld, in geordneten Feldern auch die Reihenfolge.",
  correct: "Richtig, wenn jeder Baustein in seinem Feld liegt und geordnete Felder die richtige Folge haben.",
  mistakes: [
    "Eine Angabe in eine Rubrik gelegt, die eine andere Frage beantwortet.",
    "Eine Angabe aufs Blatt gelegt, die dort niemand braucht.",
    "In einer Rubrik die ältere Angabe nach oben gestellt.",
  ],
};
