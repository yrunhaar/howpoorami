import type { ComedicLines } from "./types";

/** Data-bound context lines (one factual sentence plus one of perspective). Placeholders: {country}, {above}, {below}. */
export const pt: ComedicLines = {
  percentileTiers: [
    { min: 0, max: 10, lines: ["Você tem menos patrimônio do que {above}% dos adultos em {country}. Patrimônio baixo é comum aqui e diz mais sobre como a riqueza é repartida do que sobre você."] },
    { min: 10, max: 40, lines: ["Em {country}, mais adultos têm mais do que você do que menos ({above}% têm mais). A metade inferior dos adultos detém, junta, apenas uma pequena fatia de toda a riqueza."] },
    { min: 40, max: 60, lines: ["Você está perto do meio: cerca de {above}% dos adultos em {country} têm mais do que você e {below}% têm menos. Metade dos adultos fica de cada lado da posição típica."] },
    { min: 60, max: 90, lines: ["Você tem mais patrimônio do que {below}% dos adultos em {country}. Muitas pessoas deste grupo se descrevem como classe média; veja onde o meio realmente está."] },
    { min: 90, max: 99, lines: ["Você está entre os 10% mais ricos dos adultos em {country}. Esse grupo detém a maior parte da riqueza do país e ainda está longe do 1% do topo."] },
    { min: 99, max: 101, lines: ["Você está entre o 1% mais rico dos adultos em {country}. Juntos, esse grupo detém uma fatia muito grande da riqueza privada do país."] },
  ],
};
