import type { Fetcher } from "@family/data";
import { eurostatIncome } from "./eurostat";
import { frankfurterFx } from "./fx";
import { pipDist } from "./pip";
import { forbesRtb } from "./rtb";
import { taxRates } from "./tax";
import { wbCpi, wbPop, wbPpp } from "./wb";
import { widFx, widIncome, widWealth } from "./wid";

export const FETCHERS: readonly Fetcher[] = [widWealth, widIncome, widFx, pipDist, wbPpp, wbCpi, wbPop, frankfurterFx, eurostatIncome, forbesRtb, taxRates];
