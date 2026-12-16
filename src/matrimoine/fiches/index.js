// Réunit les 51 fiches complètes en français et en anglais
import fr1 from "./fr-1";
import fr2 from "./fr-2";
import fr3 from "./fr-3";
import fr4 from "./fr-4";
import fr5 from "./fr-5";
import fr6 from "./fr-6";
import en1 from "./en-1";
import en2 from "./en-2";
import en3 from "./en-3";
import en4 from "./en-4";
import en5 from "./en-5";
import en6 from "./en-6";
import { CONTEXTE, STATUT, STATUT_LABEL } from "./contexte";

const withContexte = (fiches, lang) =>
  Object.fromEntries(Object.entries(fiches).map(([id, f]) => [id, { contexte: CONTEXTE[lang][id], ...f }]));

export const FICHES = {
  fr: withContexte({ ...fr1, ...fr2, ...fr3, ...fr4, ...fr5, ...fr6 }, "fr"),
  en: withContexte({ ...en1, ...en2, ...en3, ...en4, ...en5, ...en6 }, "en"),
};

// Niveau de fiabilité du récit : "etabli" par défaut
export const statutOf = (id) => STATUT[id] || "etabli";
export { STATUT_LABEL };

// Ordre d'affichage des sections d'une fiche
export const SECTIONS = [
  { key: "contexte", fr: "Le contexte historique", en: "Historical context" },
  { key: "enfance", fr: "L'enfance", en: "Childhood" },
  { key: "declic", fr: "Le déclic", en: "The turning point" },
  { key: "combat", fr: "Le combat", en: "The struggle" },
  { key: "moment", fr: "Le moment décisif", en: "The decisive moment" },
  { key: "heritage", fr: "L'héritage", en: "Legacy" },
];
