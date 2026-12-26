// Die Zahl der richtigen Antworten darf bei Mehrfachauswahlen kein Muster verraten.
import { expect, test } from "vite-plus/test";

const seiten = import.meta.glob<string>("../*/*.yaml", { query: "?raw", import: "default", eager: true });

const richtige = Object.values(seiten).flatMap((yaml) =>
  yaml
    .split("- type: multiple-choice")
    .slice(1)
    .map((rest) => rest.split("explanation:")[0] ?? "")
    .map((block) => ({
      optionen: block.match(/correct: (true|false)/g)?.length ?? 0,
      richtig: block.match(/correct: true/g)?.length ?? 0,
    })),
);

test("bei vier Optionen sind mal eine, mal zwei, mal drei richtig", () => {
  const vier = richtige.filter((a) => a.optionen === 4).map((a) => a.richtig);
  expect([...new Set(vier)].toSorted((a, b) => a - b)).toEqual([1, 2, 3]);
});

test("keine Zahl richtiger Antworten kommt bei mehr als zwei Dritteln vor", () => {
  for (const zahl of new Set(richtige.map((a) => a.richtig)))
    expect(richtige.filter((a) => a.richtig === zahl).length / richtige.length).toBeLessThanOrEqual(2 / 3);
});
