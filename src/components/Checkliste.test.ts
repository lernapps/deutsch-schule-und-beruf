import { expect, test } from "vite-plus/test";
import { check, generate, reason, solution, wrong, type PropsCheckliste } from "./Checkliste.ts";

const d: PropsCheckliste = {
  fragen: [{ id: "ton", nr: 1, text: "Passt der Ton?", kapitel: 1, hinweis: "Sprich den Satz aus." }],
  vorlagen: [
    {
      id: "a",
      auftrag: "Prüfe.",
      fragen: ["ton"],
      saetze: ["Guten Tag.", "Ich frage höflich.", "Vielen Dank."],
      maengel: [
        { frage: "ton", satz: 1, text: "Hi!" },
        { frage: "ton", satz: 2, text: "Sag mal schnell." },
      ],
    },
  ],
  bisKapitel: 1,
  alle: true,
  texte: [],
};

test("0, 1 und 2 Mängel kommen vor; Lösung richtig, falsch falsch", () => {
  const zahlen = new Set<number>();
  for (let seed = 1; seed <= 200; seed++) {
    const task = generate(seed, d);
    zahlen.add(task.maengel.length);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    expect(reason(task, wrong(task), d)).toBeDefined();
  }
  expect([...zahlen].sort()).toEqual([0, 1, 2]);
});

test("Paar-Mangel: eine Zeile, die andere oder beide gelten", () => {
  const task = generate(1, d);
  const paar = { ...task, alle: true, maengel: [{ frage: "ton", satz: 2, paar: 3 }] };
  for (const stellen of [[2], [3], [2, 3]])
    expect(check(paar, { ton: { urteil: "nicht-erfuellt", stellen } })).toBe(true);
  expect(check(paar, { ton: { urteil: "nicht-erfuellt", stellen: [1, 2] } })).toBe(false);
});

test("offene Zeile darf man zeigen, muss es aber nicht", () => {
  const task = { ...generate(1, d), alle: true, maengel: [], offen: [{ frage: "ton", satz: 2 }] };
  const sonst = Object.fromEntries(task.fragen.map((f) => [f.id, { urteil: "erfuellt" as const }]));
  expect(check(task, sonst)).toBe(true);
  expect(check(task, { ...sonst, ton: { urteil: "nicht-erfuellt", stellen: [2] } })).toBe(true);
  expect(check(task, { ...sonst, ton: { urteil: "nicht-erfuellt", stellen: [1] } })).toBe(false);
});
