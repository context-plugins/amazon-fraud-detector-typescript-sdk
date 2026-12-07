import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { predictionExplanationsSchema, type PredictionExplanations } from "./prediction-explanations.js";

export type ModelVersionEvaluation = {
  /** The output variable name. */
  outputVariableName?: string;
  /** The evaluation score generated for the model version. */
  evaluationScore?: string;
  predictionExplanations?: PredictionExplanations;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modelVersionEvaluationSchema: Schema<ModelVersionEvaluation> = s.object<ModelVersionEvaluation>(
  {
    outputVariableName: s.optional(s.string()),
    evaluationScore: s.optional(s.string()),
    predictionExplanations: s.optional(s.lazy(() => predictionExplanationsSchema)),
  },
  { additionalProperties: s.json() },
);
