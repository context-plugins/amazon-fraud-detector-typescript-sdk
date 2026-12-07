import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { externalModelSummarySchema, type ExternalModelSummary } from "./external-model-summary.js";

export type ExternalModelOutputs = {
  externalModel?: ExternalModelSummary;
  /** The fraud prediction scores from Amazon SageMaker model. */
  outputs?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const externalModelOutputsSchema: Schema<ExternalModelOutputs> = s.object<ExternalModelOutputs>(
  {
    externalModel: s.optional(s.lazy(() => externalModelSummarySchema)),
    outputs: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
