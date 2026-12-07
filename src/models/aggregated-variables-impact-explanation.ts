import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AggregatedVariablesImpactExplanation = {
  /** The names of all the event variables that were used to derive the aggregated variables. */
  eventVariableNames?: string[];
  /**
   * The relative impact of the aggregated variables in terms of magnitude on the prediction scores.
   */
  relativeImpact?: string;
  /**
   * The raw, uninterpreted value represented as log-odds of the fraud. These values are usually
   * between -10 to +10, but range from -infinity to +infinity. A positive value indicates that the
   * variables drove the risk score up. A negative value indicates that the variables drove the risk
   * score down.
   */
  logOddsImpact?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aggregatedVariablesImpactExplanationSchema: Schema<AggregatedVariablesImpactExplanation> =
  s.object<AggregatedVariablesImpactExplanation>(
    {
      eventVariableNames: s.optional(s.array(s.string())),
      relativeImpact: s.optional(s.string()),
      logOddsImpact: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
