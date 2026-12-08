import type { ComedicLines } from "./types";

/** Data-bound context lines (one factual sentence plus one of perspective). Placeholders: {country}, {above}, {below}. */
export const ja: ComedicLines = {
  percentileTiers: [
    { min: 0, max: 10, lines: ["{country}では、成人の{above}%があなたより多くの資産を持っています。ここでは資産が少ないことは珍しくなく、あなた自身よりも富の分かれ方を表しています。"] },
    { min: 10, max: 40, lines: ["{country}では、あなたより資産の多い成人の方が少ない成人より多くなっています（{above}%が上）。成人の下位半分を合わせても、全資産のごく一部しか持っていません。"] },
    { min: 40, max: 60, lines: ["あなたはほぼ中央にいます。{country}の成人の約{above}%があなたより多く、{below}%が少ない状況です。典型的な位置の上下に成人の半数ずつがいます。"] },
    { min: 60, max: 90, lines: ["あなたは{country}の成人の{below}%より多くの資産を持っています。このグループの多くは自分を中間層だと考えますが、実際の中央がどこにあるかをご覧ください。"] },
    { min: 90, max: 99, lines: ["あなたは{country}の成人の上位10%に入ります。このグループは国の富の大部分を持っていますが、上位1%とはまだ大きな差があります。"] },
    { min: 99, max: 101, lines: ["あなたは{country}の成人の上位1%に入ります。このグループを合わせると、国の民間資産のかなり大きな割合を持っています。"] },
  ],
};
