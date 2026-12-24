// Kopie in lernapps/deutsch-schule-und-beruf (E27) aus lernapps/deutsch-sachlich-schreiben (E20, work, Commit b65d70c): src/components/Zufall.test.ts.
// Verteilung der richtigen Antwort über alle Einzelwahlfragen der App (E10, gemeinsame Regeln, Nachtrag 5): Die Runtime
// mischt die Optionen je Frage fest; die richtige darf weder oft an derselben Stelle stehen noch meist die längste sein.
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import { choiceOrder } from "../../node_modules/@lernapps/app-templates/runtime/shared/questions/question.ts";

interface Block {
  type: string;
  id: string;
  options?: { text: string; correct?: boolean }[];
  pairs?: unknown[];
}
const seiten = import.meta.glob("../*/*.yaml", { query: "?raw", import: "default", eager: true }) as Record<
  string,
  string
>;
const fragen = Object.entries(seiten)
  .filter(([pfad]) => !pfad.startsWith("../data/"))
  .flatMap(([, raw]) => (parse(raw) as { blocks?: { blocks?: Block[] }[] }).blocks ?? [])
  .flatMap((abschnitt) => abschnitt.blocks ?? [])
  .filter((b) => b.type === "single-choice");

test("jede Einzelwahlfrage hat vier Optionen und genau eine richtige", () => {
  expect(fragen.length).toBeGreaterThanOrEqual(2); // wird mit den Seiten angehoben;
  for (const f of fragen) {
    expect(f.options?.length, f.id).toBe(4);
    expect(f.options?.filter((o) => o.correct).length, f.id).toBe(1);
  }
});

test("keine Stelle überwiegt", () => {
  const stellen = [0, 0, 0, 0];
  for (const f of fragen) {
    const richtig = f.options!.findIndex((o) => o.correct);
    stellen[choiceOrder(4, f.id).indexOf(richtig)]! += 1;
  }
  console.log("Stellen der richtigen Antwort:", stellen.join(" "), "von", fragen.length);
  for (const n of stellen) {
    expect(n).toBeGreaterThanOrEqual(Math.floor(fragen.length * 0.12));
    expect(n).toBeLessThanOrEqual(Math.ceil(fragen.length * 0.4));
  }
});

test("die richtige Antwort verrät sich nicht durch ihre Länge", () => {
  const laengste = fragen.filter((f) => {
    const richtig = f.options!.find((o) => o.correct)!.text.length;
    return f.options!.every((o) => o.correct || richtig > o.text.length + 3);
  });
  console.log("Richtige Antwort deutlich am längsten:", laengste.map((f) => f.id).join(", "));
  expect(laengste.length).toBeLessThanOrEqual(Math.floor(fragen.length * 0.25));
});

// E27: Jede Übungskomponente jeder Seite, mit den Daten dieser App, über viele Startwerte.
const daten = import.meta.glob("../data/*.yaml", { query: "?raw", import: "default", eager: true }) as Record<
  string,
  string
>;
const logik = import.meta.glob(["./*.ts", "!./*.test.ts"], { eager: true }) as Record<string, Logik>;
interface Logik {
  generate(seed: number, props: unknown): unknown;
  solution(task: unknown): unknown;
  wrong(task: unknown): unknown;
  check(task: unknown, answer: unknown): boolean;
  reason(task: unknown, answer: unknown, props: unknown): string | undefined;
}
const aufloesen = (v: unknown): unknown => {
  if (typeof v !== "object" || v === null || Array.isArray(v)) return v;
  const o = v as Record<string, unknown>;
  if (typeof o["data"] === "string") return parse(daten[`../data/${o["data"]}.yaml`] as string);
  return Object.fromEntries(Object.entries(o).map(([k, x]) => [k, aufloesen(x)]));
};
const uebungen = Object.values(seiten)
  .flatMap((raw) => (parse(raw) as { blocks?: { blocks?: Record<string, unknown>[] }[] }).blocks ?? [])
  .flatMap((abschnitt) => abschnitt.blocks ?? [])
  .filter((b) => b["type"] === "vue-component" && b["examples"] !== undefined);

test("jede Übungskomponente: Lösung richtig, falsche Antwort falsch und begründet, über 300 Startwerte", () => {
  expect(uebungen.length).toBeGreaterThanOrEqual(10);
  for (const b of uebungen) {
    const m = logik[`./${b["component"] as string}.ts`] as Logik;
    const props = aufloesen(b["props"]);
    for (let seed = 1; seed <= 300; seed++) {
      const task = m.generate(seed, props);
      const wo = `${b["id"] as string}, Startwert ${seed}`;
      expect(m.check(task, m.solution(task)), wo).toBe(true);
      expect(m.check(task, m.wrong(task)), wo).toBe(false);
      expect(m.reason(task, m.wrong(task), props), wo).toBeTruthy();
    }
  }
});
