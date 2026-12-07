import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  aggregatedVariablesImpactExplanationSchema,
  type AggregatedVariablesImpactExplanation,
} from "./aggregated-variables-impact-explanation.js";
import {
  variableImpactExplanationSchema,
  type VariableImpactExplanation,
} from "./variable-impact-explanation.js";

export type PredictionExplanations = {
  /** The details of the event variable's impact on the prediction score. */
  variableImpactExplanations?: VariableImpactExplanation[];
  /**
   * The details of the aggregated variables impact on the prediction score. Account Takeover
   * Insights (ATI) model uses event variables from the login data you provide to continuously
   * calculate a set of variables (aggregated variables) based on historical events. For example,
   * your ATI model might calculate the number of times an user has logged in using the same IP
   * address. In this case, event variables used to derive the aggregated variables are IP address
   * and user.
   */
  aggregatedVariablesImpactExplanations?: AggregatedVariablesImpactExplanation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const predictionExplanationsSchema: Schema<PredictionExplanations> = s.object<PredictionExplanations>(
  {
    variableImpactExplanations: s.optional(s.array(s.lazy(() => variableImpactExplanationSchema))),
    aggregatedVariablesImpactExplanations: s.optional(
      s.array(s.lazy(() => aggregatedVariablesImpactExplanationSchema)),
    ),
  },
  { additionalProperties: s.json() },
);
