import type { ComedicLines } from "./types";

/** Data-bound context lines (one factual sentence plus one of perspective). Placeholders: {country}, {above}, {below}. */
export const es: ComedicLines = {
  percentileTiers: [
    { min: 0, max: 10, lines: ["Tienes menos patrimonio que el {above}% de los adultos de {country}. Un patrimonio bajo es habitual aquí y dice más sobre cómo se reparte la riqueza que sobre ti."] },
    { min: 10, max: 40, lines: ["En {country}, más adultos tienen más que tú que menos ({above}% tienen más). La mitad inferior de los adultos posee junta solo una parte pequeña de toda la riqueza."] },
    { min: 40, max: 60, lines: ["Estás cerca del centro: alrededor del {above}% de los adultos de {country} tiene más que tú y el {below}% tiene menos. La mitad de los adultos está a cada lado de la posición típica."] },
    { min: 60, max: 90, lines: ["Tienes más patrimonio que el {below}% de los adultos de {country}. Muchas personas de este grupo se describen como clase media; aquí está dónde se sitúa realmente el centro."] },
    { min: 90, max: 99, lines: ["Estás en el 10% superior de los adultos de {country}. Ese grupo posee la mayor parte de la riqueza del país y aún está lejos del 1% más rico."] },
    { min: 99, max: 101, lines: ["Estás en el 1% superior de los adultos de {country}. Juntos, ese grupo posee una parte muy grande de la riqueza privada del país."] },
  ],
};
