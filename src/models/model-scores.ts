import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modelVersionSchema, type ModelVersion } from "./model-version.js";

export type ModelScores = {
  modelVersion?: ModelVersion;
  /** The model's fraud prediction scores. */
  scores?: Record<string, number>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modelScoresSchema: Schema<ModelScores> = s.object<ModelScores>(
  {
    modelVersion: s.optional(s.lazy(() => modelVersionSchema)),
    scores: s.optional(s.record(s.string(), s.float64())),
  },
  { additionalProperties: s.json() },
);
