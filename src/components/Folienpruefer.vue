<!-- Folienpruefer (E27), siehe Folienpruefer.ts. Die Folien sind gezeichnet (SVG) mit festen Farben, damit Größe und
Kontrast auf jedem Gerät gleich aussehen. -->
<script setup lang="ts">
import { computed, ref, useId, watch } from "vue";
import { type Answer, beschreibe, type Folie, generate, schluessel } from "./Folienpruefer.ts";
import { fuellen } from "./Zufall.ts";

const props = defineProps<{
  /** Die Themen mit den Texten ihrer Folien (src/data/folien-themen.yaml). */
  themen: {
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
  }[];
  merkmale: {
    /** @verbatim */
    id: string;
    name: string;
    hinweis: string;
  }[];
  /** @verbatim */
  modus: "beste" | "stoert";
  anzahl?: number;
  bilder: {
    /** @verbatim */
    id: string;
    name: string;
  }[];
  quellenzeile: string;
  texte: {
    frageBeste: string;
    frageStoert: string;
    folie: string;
    wahl: string;
    auswahl: string;
    zurWahl: string;
    leer: string;
    falschBeste: string;
    falschStoert: string;
    unbeantwortet: string;
    gross: string;
    klein: string;
    dunkel: string;
    blass: string;
    bild: string;
    quelle: string;
    ohneQuelle: string;
  };
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const name = useId();
const task = computed(() => generate(props.seed, props));
const wahl = ref<Answer>({});

watch(
  () => props.seed,
  () => {
    wahl.value = {};
    emit("answer", undefined);
  },
);

function waehle(k: string, wert: string): void {
  wahl.value = { ...wahl.value, [k]: wert };
  emit("answer", schluessel(task.value).every((x) => wahl.value[x]) ? { ...wahl.value } : undefined);
}

/** Bricht Text in Zeilen mit höchstens `breite` Zeichen. */
function umbrechen(text: string, breite: number): string[] {
  const zeilen: string[] = [];
  for (const wort of text.split(" ")) {
    const letzte = zeilen[zeilen.length - 1];
    if (letzte !== undefined && `${letzte} ${wort}`.length <= breite) zeilen[zeilen.length - 1] = `${letzte} ${wort}`;
    else zeilen.push(wort);
  }
  return zeilen;
}

function zeilen(f: Folie) {
  // Viele Punkte stehen in zwei Spalten in normaler Größe: Sonst sähe die Schrift „zu klein“ aus.
  const spalten = !f.saetze && !f.klein && f.punkte.length > 4;
  const groesse = f.klein ? 7 : f.saetze ? 11 : spalten ? 13 : 15;
  const hoehe = f.klein ? 10 : f.saetze ? 13.5 : spalten ? 17 : 22;
  const breite = f.klein ? 50 : f.saetze ? 34 : spalten ? 14 : 25;
  const oben = (f.klein ? 36 : 50) + (titel(f).length - 1) * (f.klein ? 10 : 18);
  const proSpalte = spalten ? Math.ceil(f.punkte.length / 2) : f.punkte.length;
  let y = oben;
  return f.punkte.flatMap((punkt, i) => {
    if (i === proSpalte) y = oben;
    const x = i < proSpalte ? 12 : 118;
    return umbrechen(f.saetze ? punkt : `• ${punkt}`, breite).map((text) => {
      const zeile = { text, x, y, groesse };
      y += hoehe;
      return zeile;
    });
  });
}
const titel = (f: Folie) => umbrechen(f.titel, f.klein ? 44 : 22);
const farbe = (f: Folie) => (f.blass ? "#c9c9c9" : "#111111");
const folienname = (n: number) => fuellen(props.texte.folie, { n });
</script>

<template>
  <div class="folienpruefer">
    <p class="fp-auftrag">{{ modus === "beste" ? texte.frageBeste : texte.frageStoert }}</p>
    <div class="fp-folien">
      <div v-for="(f, i) in task.folien" :key="i" class="fp-folie">
        <p class="fp-name">{{ folienname(i + 1) }}</p>
        <svg viewBox="0 0 320 180" role="img" :aria-label="`${folienname(i + 1)}: ${beschreibe(f, $props)}`">
          <rect width="320" height="180" fill="#ffffff" />
          <text
            v-for="(t, j) in titel(f)"
            :key="`t${j}`"
            x="12"
            :y="22 + j * (f.klein ? 10 : 18)"
            :font-size="f.klein ? 9 : 17"
            font-weight="700"
            :fill="farbe(f)"
          >
            {{ t }}
          </text>
          <text v-for="(z, j) in zeilen(f)" :key="j" :x="z.x" :y="z.y" :font-size="z.groesse" :fill="farbe(f)">
            {{ z.text }}
          </text>
          <g transform="translate(232 60)" :opacity="f.blass ? 0.35 : 1">
            <g v-if="f.bild === 'brot'">
              <ellipse cx="38" cy="40" rx="38" ry="24" fill="#c98a3d" />
              <path d="M20 30 l8 16 M36 24 l8 18 M52 28 l6 16" stroke="#7a4d1b" stroke-width="3" fill="none" />
            </g>
            <g v-else-if="f.bild === 'ofen'">
              <rect x="6" y="8" width="64" height="60" rx="4" fill="#666666" />
              <rect x="16" y="28" width="44" height="30" fill="#f2a33a" />
              <circle cx="20" cy="18" r="4" fill="#ffffff" />
              <circle cx="34" cy="18" r="4" fill="#ffffff" />
            </g>
            <g v-else-if="f.bild === 'uhr'">
              <circle cx="38" cy="38" r="32" fill="#ffffff" stroke="#333333" stroke-width="4" />
              <path d="M38 38 V16 M38 38 L54 46" stroke="#333333" stroke-width="4" fill="none" />
            </g>
            <g v-else-if="f.bild === 'rakete'">
              <path d="M38 2 C54 20 54 46 48 62 H28 C22 46 22 20 38 2 Z" fill="#8892c9" />
              <circle cx="38" cy="30" r="7" fill="#ffffff" />
              <path d="M28 62 L14 74 L26 48 M48 62 L62 74 L50 48 M32 64 L38 82 L44 64" fill="#d9534f" />
            </g>
            <g v-else-if="f.bild === 'katze'">
              <circle cx="38" cy="46" r="28" fill="#9b8b7a" />
              <path d="M14 32 L14 4 L34 20 Z M62 32 L62 4 L42 20 Z" fill="#9b8b7a" />
              <circle cx="28" cy="42" r="4" fill="#222222" />
              <circle cx="48" cy="42" r="4" fill="#222222" />
              <path d="M38 52 l-5 6 h10 Z" fill="#c2566a" />
            </g>
            <g v-else>
              <circle cx="38" cy="38" r="32" fill="#ffffff" stroke="#222222" stroke-width="3" />
              <path d="M38 24 L52 34 L46 50 H30 L24 34 Z" fill="#222222" />
            </g>
          </g>
          <text v-if="f.quelle" x="308" y="172" text-anchor="end" :font-size="f.klein ? 6 : 9" :fill="farbe(f)">
            {{ quellenzeile }}
          </text>
        </svg>
        <label v-if="modus === 'beste'" class="fp-wahl" :class="{ 'fp-gewaehlt': wahl['beste'] === String(i + 1) }">
          <input
            type="radio"
            :name="`${name}-beste`"
            :checked="wahl['beste'] === String(i + 1)"
            @change="waehle('beste', String(i + 1))"
          />
          {{ fuellen(texte.wahl, { n: i + 1 }) }}
        </label>
        <label v-else class="fp-liste">
          <span>{{ fuellen(texte.auswahl, { n: i + 1 }) }}</span>
          <select
            :value="wahl[String(i + 1)] ?? ''"
            @change="waehle(String(i + 1), ($event.target as HTMLSelectElement).value)"
          >
            <option value="" disabled>{{ texte.leer }}</option>
            <option v-for="m in merkmale" :key="m.id" :value="m.id">{{ m.name }}</option>
          </select>
        </label>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fp-auftrag {
  font-weight: 700;
}
.fp-folien {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
  gap: 1rem;
}
.fp-folie {
  min-width: 0;
}
.fp-name {
  margin: 0 0 0.25rem;
  font-weight: 700;
}
.fp-folie svg {
  display: block;
  width: 100%;
  height: auto;
  border: 2px solid var(--page-border);
}
.fp-wahl {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 44px;
  margin-top: 0.4rem;
  padding: 0 0.6rem;
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
}
.fp-gewaehlt {
  border: 3px solid var(--page-accent);
  font-weight: 700;
}
.fp-wahl:focus-within {
  outline: 3px solid var(--page-text);
  outline-offset: 2px;
}
.fp-liste {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  margin-top: 0.4rem;
}
.fp-liste select {
  min-height: 44px;
  max-width: 100%;
  font: inherit;
  color: var(--page-text);
  background: var(--page-background);
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
}
</style>
