import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VariableImpactExplanation = {
  /** The event variable name. */
  eventVariableName?: string;
  /**
   * The event variable's relative impact in terms of magnitude on the prediction scores. The
   * relative impact values consist of a numerical rating (0-5, 5 being the highest) and direction
   * (increased/decreased) impact of the fraud risk.
   */
  relativeImpact?: string;
  /**
   * The raw, uninterpreted value represented as log-odds of the fraud. These values are usually
   * between -10 to +10, but range from - infinity to + infinity. A positive value indicates that
   * the variable drove the risk score up. A negative value indicates that the variable drove the
   * risk score down.
   */
  logOddsImpact?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const variableImpactExplanationSchema: Schema<VariableImpactExplanation> =
  s.object<VariableImpactExplanation>(
    {
      eventVariableName: s.optional(s.string()),
      relativeImpact: s.optional(s.string()),
      logOddsImpact: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
