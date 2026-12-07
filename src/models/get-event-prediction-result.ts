import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { externalModelOutputsSchema, type ExternalModelOutputs } from "./external-model-outputs.js";
import { modelScoresSchema, type ModelScores } from "./model-scores.js";
import { ruleResultSchema, type RuleResult } from "./rule-result.js";

export type GetEventPredictionResult = {
  /**
   * The model scores. Amazon Fraud Detector generates model scores between 0 and 1000, where 0 is
   * low fraud risk and 1000 is high fraud risk. Model scores are directly related to the false
   * positive rate (FPR). For example, a score of 600 corresponds to an estimated 10% false positive
   * rate whereas a score of 900 corresponds to an estimated 2% false positive rate.
   */
  modelScores?: ModelScores[];
  /** The results from the rules. */
  ruleResults?: RuleResult[];
  /** The model scores for Amazon SageMaker models. */
  externalModelOutputs?: ExternalModelOutputs[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEventPredictionResultSchema: Schema<GetEventPredictionResult> =
  s.object<GetEventPredictionResult>(
    {
      modelScores: s.optional(s.array(s.lazy(() => modelScoresSchema))),
      ruleResults: s.optional(s.array(s.lazy(() => ruleResultSchema))),
      externalModelOutputs: s.optional(s.array(s.lazy(() => externalModelOutputsSchema))),
    },
    { additionalProperties: s.json() },
  );
