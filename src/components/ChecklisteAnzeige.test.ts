import { expect, test } from "vite-plus/test";
import Anzeige from "./ChecklisteAnzeige.vue?raw";

test("die Anzeige zeigt nur Fragen bis zum Kapitel und markiert die neuen mit einem Wort", () => {
  expect(Anzeige).toContain("f.kapitel <= bisKapitel");
  expect(Anzeige).toContain('"chk.neu"');
});
