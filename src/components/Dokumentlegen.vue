<script setup lang="ts">
// Dokumentlegen (E27, lernapps/apps#1502): ein leeres Blatt mit Feldern, darunter Bausteine. Baustein antippen, dann
// in der Liste darunter ein Feld wählen; ein gelegter Baustein geht beim Antippen zurück. Geordnete Felder haben Pfeilknöpfe.
import { computed, nextTick, ref, useId, watch } from "vue";
import { generate, RAUS, vorlageVon, type Answer } from "./Dokumentlegen.ts";
import { fuellen } from "./Zufall.ts";

const props = defineProps<{
  vorlagen: {
    /** @verbatim */
    id: string;
    auftrag: string;
    felder: {
      /** @verbatim */
      id: string;
      name: string;
      frage: string;
      geordnet?: boolean;
      ordnung?: string;
      anzahl?: number;
    }[];
    bausteine: {
      /** @verbatim */
      id: string;
      text: string;
      /** @verbatim */
      feld?: string;
      rang?: number;
      /** @verbatim */
      auch?: string[];
      hinweis: string;
      /** @verbatim */
      gruppe?: string;
    }[];
    ablenker?: number;
  }[];
  /** @verbatim */
  auswahl?: string;
  texte: {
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
    falsch: string;
    falschRaus: string;
    fehltRaus: string;
    ordnung: string;
    unbeantwortet: string;
  };
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const uid = useId();
const task = computed(() => generate(props.seed, props));
const vorlage = computed(() => vorlageVon(props, task.value.vorlage));
const felder = computed(() => [
  ...(vorlage.value?.felder ?? []),
  { id: RAUS, name: props.texte.raus, frage: props.texte.rausFrage, geordnet: false },
]);
const text = (k: string) => vorlage.value?.bausteine.find((b) => b.id === k)?.text ?? k;

const liegt = ref<Record<string, string[]>>({});
const gewaehlt = ref<string | undefined>(undefined);
const meldung = ref("");
const wurzel = ref<HTMLElement | null>(null);

const frei = computed(() => task.value.karten.filter((k) => !Object.values(liegt.value).some((l) => l.includes(k))));
const in_ = (f: string) => liegt.value[f] ?? [];

// Eine neue Aufgabe beginnt leer; die Eingabe hängt nur am seed, nie am neu berechneten task.
watch(
  () => props.seed,
  () => {
    liegt.value = {};
    gewaehlt.value = undefined;
    meldung.value = "";
  },
);

function melden(): void {
  emit("answer", frei.value.length === 0 ? JSON.parse(JSON.stringify(liegt.value)) : undefined);
}

function fokus(selektor: string): void {
  void nextTick(() => wurzel.value?.querySelector<HTMLElement>(selektor)?.focus());
}

function ablegen(f: string): void {
  const k = gewaehlt.value;
  if (k === undefined) return;
  liegt.value = { ...liegt.value, [f]: [...in_(f), k] };
  gewaehlt.value = undefined;
  meldung.value = fuellen(props.texte.gelegt, {
    karte: text(k),
    feld: felder.value.find((x) => x.id === f)?.name ?? "",
  });
  melden();
  fokus(".dl-bank button");
}

function zurueck(f: string, k: string): void {
  liegt.value = { ...liegt.value, [f]: in_(f).filter((x) => x !== k) };
  meldung.value = fuellen(props.texte.zurueck, { karte: text(k) });
  melden();
  fokus(`[data-karte="${CSS.escape(k)}"]`);
}

function schiebe(f: string, i: number, um: number): void {
  const liste = [...in_(f)];
  const nach = i + um;
  if (nach < 0 || nach >= liste.length) return;
  const [k] = liste.splice(i, 1) as [string];
  liste.splice(nach, 0, k);
  liegt.value = { ...liegt.value, [f]: liste };
  meldung.value = `${nach + 1}: ${text(k)}`;
  melden();
}
</script>

<template>
  <div ref="wurzel" class="dl" @keydown.esc="gewaehlt = undefined">
    <p class="dl-auftrag">{{ vorlage?.auftrag }}</p>
    <p>{{ texte.aufgabe }}</p>
    <ol class="dl-blatt">
      <li v-for="f in felder" :key="f.id" class="dl-feld" :class="{ 'dl-raus': f.id === RAUS }">
        <p :id="`${uid}-${f.id}`" class="dl-name">{{ f.name }}</p>
        <ul v-if="in_(f.id).length > 0" :aria-labelledby="`${uid}-${f.id}`">
          <li v-for="(k, i) in in_(f.id)" :key="k" class="dl-zeile">
            <button
              type="button"
              class="dl-karte"
              :title="texte.zurueck.replace('{karte}', '')"
              @click="zurueck(f.id, k)"
            >
              {{ text(k) }}
            </button>
            <span v-if="f.geordnet" class="dl-pfeile">
              <button
                type="button"
                :disabled="i === 0"
                :aria-label="`${texte.hoch}: ${text(k)}`"
                @click="schiebe(f.id, i, -1)"
              >
                ↑
              </button>
              <button
                type="button"
                :disabled="i === in_(f.id).length - 1"
                :aria-label="`${texte.runter}: ${text(k)}`"
                @click="schiebe(f.id, i, 1)"
              >
                ↓
              </button>
            </span>
          </li>
        </ul>
        <p v-else class="dl-leer">{{ texte.leer }}</p>
      </li>
    </ol>
    <div class="dl-bank" role="group" :aria-label="texte.bank">
      <p class="dl-name">{{ texte.bank }}</p>
      <ul>
        <li v-for="k in frei" :key="k">
          <button
            type="button"
            class="dl-karte"
            :data-karte="k"
            :aria-pressed="gewaehlt === k"
            @click="gewaehlt = gewaehlt === k ? undefined : k"
          >
            {{ text(k) }}
          </button>
          <div v-if="gewaehlt === k" class="dl-wohin" role="group" :aria-label="texte.hierhin">
            <p>{{ texte.hierhin }}</p>
            <button v-for="f in felder" :key="f.id" type="button" class="dl-hier" @click="ablegen(f.id)">
              {{ f.name }}
            </button>
          </div>
        </li>
      </ul>
    </div>
    <p class="dl-meldung" aria-live="polite">{{ meldung }}</p>
  </div>
</template>

<style scoped>
.dl-auftrag {
  font-weight: 700;
}
.dl ul,
.dl-blatt {
  list-style: none;
  margin: 0;
  padding: 0;
}
.dl-blatt {
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  padding: 0.5rem;
  background: var(--page-surface);
}
.dl-feld {
  margin: 0 0 0.5rem;
  padding: 0.4rem 0.6rem;
  border: 2px dashed var(--page-border);
  border-radius: 0.3rem;
}
.dl-raus {
  border-style: dotted;
}
.dl-name {
  margin: 0 0 0.25rem;
  font-weight: 700;
}
.dl-leer {
  margin: 0;
  color: var(--page-muted);
}
.dl-zeile {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0.25rem 0;
}
.dl-pfeile {
  display: flex;
  gap: 0.5rem;
}
.dl button {
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0.4rem 0.75rem;
  border: 1px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-surface);
  color: var(--page-text);
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.dl button:disabled {
  opacity: 0.35;
  cursor: default;
}
.dl button:focus-visible {
  outline: 3px solid var(--page-text);
  outline-offset: 2px;
}
.dl-bank > ul {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.dl-bank > ul > li:has(.dl-wohin) {
  flex-basis: 100%;
}
.dl-bank .dl-karte[aria-pressed="true"] {
  background: var(--page-accent);
  color: var(--page-on-accent);
  outline: 3px solid var(--page-accent);
  outline-offset: 2px;
}
.dl .dl-hier {
  border: 2px solid var(--page-accent);
}
.dl-wohin {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  margin: 0.25rem 0 0.5rem;
  padding: 0.5rem;
  border-left: 4px solid var(--page-accent);
}
.dl-wohin p {
  margin: 0;
  font-weight: 700;
}
.dl-meldung {
  min-height: 1.5rem;
  color: var(--page-muted);
}
</style>
