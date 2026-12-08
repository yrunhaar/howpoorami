import type { ComedicLines } from "./types";

/** Data-bound context lines (one factual sentence plus one of perspective). Placeholders: {country}, {above}, {below}. */
export const zhCn: ComedicLines = {
  percentileTiers: [
    { min: 0, max: 10, lines: ["在{country}，有{above}%的成年人拥有的财富比你多。这里财富较少很常见，它更多说明财富如何分配，而不是你个人的问题。"] },
    { min: 10, max: 40, lines: ["在{country}，拥有比你更多财富的成年人多于更少的人（{above}%比你多）。成年人中较低的一半合计只持有全部财富的一小部分。"] },
    { min: 40, max: 60, lines: ["你接近中间位置：{country}约有{above}%的成年人比你多，{below}%比你少。一半成年人在典型水平的两侧各占一边。"] },
    { min: 60, max: 90, lines: ["你拥有的财富多于{country}{below}%的成年人。这一群体中许多人认为自己属于中产；这里展示了中间真正所在的位置。"] },
    { min: 90, max: 99, lines: ["你位于{country}成年人的前10%。这一群体持有该国大部分财富，但离最富的1%仍然很远。"] },
    { min: 99, max: 101, lines: ["你位于{country}成年人的前1%。这一群体合计持有该国私人财富中非常大的份额。"] },
  ],
};
