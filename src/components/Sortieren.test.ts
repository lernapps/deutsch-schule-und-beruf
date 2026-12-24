import { expect, test } from "vite-plus/test";
import { check, generate, reason, solution, wrong, type Props } from "./Sortieren.ts";

const props: Props = {
  runden: [
    {
      id: "r",
      auftrag: "Sortiere.",
      faecher: [
        { id: "x", name: "X" },
        { id: "y", name: "Y" },
      ],
      karten: ["x", "y", "x", "y", "x", "y"].map((fach, i) => ({
        id: `k${i}`,
        text: `Karte ${i}`,
        fach,
        hinweis: "h",
        grenzfall: i === 0 ? "g" : undefined,
      })),
    },
  ],
  anzahl: 4,
  texte: { karte: "k", falsch: "{karte} {hinweis}", unbeantwortet: "u", grenzfall: "g" },
};

test("jedes Fach und ein Grenzfall kommen vor; Lösung richtig, falsch falsch", () => {
  for (let seed = 1; seed <= 200; seed++) {
    const task = generate(seed, props);
    expect(task.karten).toContain("k0");
    expect(new Set(Object.values(task.richtig)).size).toBe(2);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    expect(reason(task, wrong(task), props)).toBeDefined();
  }
});
