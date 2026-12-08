import type { ComedicLines } from "./types";

/** Data-bound context lines (one factual sentence plus one of perspective). Placeholders: {country}, {above}, {below}. */
export const fr: ComedicLines = {
  percentileTiers: [
    { min: 0, max: 10, lines: ["Vous détenez moins de patrimoine que {above}% des adultes en {country}. Un faible patrimoine y est courant et en dit plus sur le partage des richesses que sur vous."] },
    { min: 10, max: 40, lines: ["En {country}, plus d'adultes possèdent davantage que vous que moins ({above}% ont plus). La moitié inférieure des adultes ne détient ensemble qu'une petite part du patrimoine total."] },
    { min: 40, max: 60, lines: ["Vous êtes près du milieu : environ {above}% des adultes en {country} ont plus que vous et {below}% ont moins. La moitié des adultes se trouve de chaque côté de la position typique."] },
    { min: 60, max: 90, lines: ["Vous détenez plus que {below}% des adultes en {country}. Beaucoup de personnes de ce groupe se disent classe moyenne ; voici où se situe réellement le milieu."] },
    { min: 90, max: 99, lines: ["Vous faites partie des 10% d'adultes les plus aisés en {country}. Ce groupe détient l'essentiel du patrimoine du pays et reste loin du 1% supérieur."] },
    { min: 99, max: 101, lines: ["Vous faites partie du 1% d'adultes les plus aisés en {country}. Ensemble, ce groupe détient une très grande part du patrimoine privé du pays."] },
  ],
};
