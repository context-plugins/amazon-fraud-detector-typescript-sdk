import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modelVersionEvaluationSchema, type ModelVersionEvaluation } from "./model-version-evaluation.js";

export type EvaluatedModelVersion = {
  /** The model ID. */
  modelId?: string;
  /** The model version. */
  modelVersion?: string;
  /** The model type. Valid values: ONLINE_FRAUD_INSIGHTS | TRANSACTION_FRAUD_INSIGHTS */
  modelType?: string;
  /** Evaluations generated for the model version. */
  evaluations?: ModelVersionEvaluation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluatedModelVersionSchema: Schema<EvaluatedModelVersion> = s.object<EvaluatedModelVersion>(
  {
    modelId: s.optional(s.string()),
    modelVersion: s.optional(s.string()),
    modelType: s.optional(s.string()),
    evaluations: s.optional(s.array(s.lazy(() => modelVersionEvaluationSchema))),
  },
  { additionalProperties: s.json() },
);
