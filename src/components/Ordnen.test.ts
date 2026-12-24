import { expect, test } from "vite-plus/test";
import { check, generate, reason, solution, wrong, type Props } from "./Ordnen.ts";

const props: Props = {
  runden: [
    {
      id: "r",
      auftrag: "Ordne.",
      saetze: [
        { id: "a", text: "Erstens", platz: 1, hinweis: "h" },
        { id: "b", text: "Zweitens", platz: 2, hinweis: "h" },
        { id: "c", text: "Drittens", platz: 3, hinweis: "h" },
      ],
    },
  ],
  texte: { frage: "f", hoch: "h", runter: "r", falsch: "{karte}: {hinweis}", unbeantwortet: "u" },
};

test("über viele Startwerte: nie schon geordnet, Lösung richtig, falsch falsch", () => {
  for (let seed = 1; seed <= 200; seed++) {
    const task = generate(seed, props);
    expect(check(task, task.saetze)).toBe(false);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    expect(reason(task, wrong(task), props)).toBeDefined();
  }
});
