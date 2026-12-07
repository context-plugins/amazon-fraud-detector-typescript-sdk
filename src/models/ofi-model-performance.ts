import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { uncertaintyRangeSchema, type UncertaintyRange } from "./uncertainty-range.js";

export type OfiModelPerformance = {
  /**
   * The area under the curve (auc). This summarizes the total positive rate (tpr) and false
   * positive rate (FPR) across all possible model score thresholds.
   */
  auc?: number;
  uncertaintyRange?: UncertaintyRange;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ofiModelPerformanceSchema: Schema<OfiModelPerformance> = s.object<OfiModelPerformance>(
  {
    auc: s.optional(s.float64()),
    uncertaintyRange: s.optional(s.lazy(() => uncertaintyRangeSchema)),
  },
  { additionalProperties: s.json() },
);
