import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UncertaintyRange = {
  /** The lower bound value of the area under curve (auc). */
  lowerBoundValue: number;
  /** The upper bound value of the area under curve (auc). */
  upperBoundValue: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uncertaintyRangeSchema: Schema<UncertaintyRange> = s.object<UncertaintyRange>(
  {
    lowerBoundValue: s.float64(),
    upperBoundValue: s.float64(),
  },
  { additionalProperties: s.json() },
);
