import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import { check, generate, reason, solution, wrong, type Props } from "./Folienpruefer.ts";
import themen from "../data/folien-themen.yaml?raw";
import merkmale from "../data/folien-merkmale.yaml?raw";
import bilder from "../data/folien-bilder.yaml?raw";

const texte = Object.fromEntries(
  "frageBeste frageStoert folie wahl auswahl zurWahl leer falschBeste falschStoert unbeantwortet gross klein dunkel blass bild quelle ohneQuelle"
    .split(" ")
    .map((k) => [k, k]),
) as unknown as Props["texte"];

for (const modus of ["beste", "stoert"] as const) {
  const props: Props = {
    themen: parse(themen),
    merkmale: parse(merkmale),
    bilder: parse(bilder),
    modus,
    anzahl: 3,
    quellenzeile: "Bild: eigene Zeichnung",
    texte,
  };
  test(`${modus}: über viele Startwerte genau eine Lösung, Mängel verschieden`, () => {
    const stellen = new Set<string>();
    for (let seed = 1; seed <= 300; seed++) {
      const task = generate(seed, props);
      const maengel = task.folien.map((f) => f.mangel);
      expect(new Set(maengel).size).toBe(3);
      expect(maengel.filter((m) => m === "").length).toBe(modus === "beste" ? 1 : 0);
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
      expect(reason(task, wrong(task), props)).toBeDefined();
      stellen.add(String(maengel.indexOf("")));
    }
    if (modus === "beste") expect([...stellen].sort()).toEqual(["0", "1", "2"]);
  });
}
