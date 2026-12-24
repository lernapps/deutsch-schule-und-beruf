import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import { check, describe, generate, reason, solution, wrong, type Props, type Vorlage } from "./Dokumentlegen.ts";

const dateien = import.meta.glob("../data/dokumente-*.yaml", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;
const texte: Props["texte"] = {
  aufgabe: "a",
  bank: "b",
  raus: "gehört nicht hinein",
  rausFrage: "f",
  hierhin: "hierhin",
  hoch: "h",
  runter: "r",
  gelegt: "g",
  zurueck: "z",
  leer: "l",
  falsch: "„{karte}“ liegt bei {feld}: {frage} {hinweis}",
  falschRaus: "„{karte}“ liegt bei {feld}. {hinweis}",
  fehltRaus: "„{karte}“ gehört aufs Blatt. {hinweis}",
  ordnung: "{feld}: {hinweis}",
  unbeantwortet: "u",
};

test("jede Vorlage: Felder und Bausteine sind stimmig; über 200 Startwerte gilt Lösung richtig, falsch falsch", () => {
  for (const raw of Object.values(dateien)) {
    const vorlagen = parse(raw) as Vorlage[];
    for (const v of vorlagen) {
      const felder = v.felder.map((f) => f.id);
      expect(new Set(v.bausteine.map((b) => b.id)).size, v.id).toBe(v.bausteine.length);
      for (const b of v.bausteine)
        for (const f of [b.feld, ...(b.auch ?? [])]) if (f) expect(felder, b.id).toContain(f);
      const props: Props = { vorlagen: [v], texte };
      for (let seed = 1; seed <= 200; seed++) {
        const task = generate(seed, props);
        expect(check(task, solution(task))).toBe(true);
        expect(check(task, wrong(task))).toBe(false);
        expect(reason(task, wrong(task), props)).toBeDefined();
        expect(describe(task, props).task).toContain("-");
      }
    }
  }
});

test("Reihenfolge zählt nur in geordneten Feldern; gleiche Ränge dürfen tauschen", () => {
  const v: Vorlage = {
    id: "x",
    auftrag: "a",
    felder: [{ id: "f", name: "F", frage: "?", geordnet: true, ordnung: "Was war zuletzt?" }],
    bausteine: [
      { id: "neu", feld: "f", rang: 1, text: "2025", hinweis: "h" },
      { id: "alt", feld: "f", rang: 2, text: "2020", hinweis: "h" },
    ],
    ablenker: 0,
  };
  const props: Props = { vorlagen: [v], texte };
  const task = generate(1, props);
  expect(check(task, { f: ["neu", "alt"] })).toBe(true);
  expect(check(task, { f: ["alt", "neu"] })).toBe(false);
  expect(reason(task, { f: ["alt", "neu"] }, props)).toBe("F: Was war zuletzt?");
});

test("eine zweite zulässige Rubrik gilt auch", () => {
  const v = (parse(dateien["../data/dokumente-rubriken.yaml"] as string) as Vorlage[])[0] as Vorlage;
  const props: Props = { vorlagen: [v], texte };
  for (let seed = 1; seed <= 100; seed++) {
    const task = generate(seed, props);
    if (!task.karten.includes("trainerin")) continue;
    const a = solution(task);
    a["interessen"] = (a["interessen"] ?? []).filter((k) => k !== "trainerin");
    a["praxis"] = [...(a["praxis"] ?? []), "trainerin"];
    expect(check(task, a)).toBe(true);
    return;
  }
  throw new Error("Trainerin kam nicht vor");
});
