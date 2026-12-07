import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EvaluatedExternalModel = {
  /** The endpoint of the external (Amazon Sagemaker) model. */
  modelEndpoint?: string;
  /** Indicates whether event variables were used to generate predictions. */
  useEventVariables?: boolean;
  /** Input variables use for generating predictions. */
  inputVariables?: Record<string, string>;
  /** Output variables. */
  outputVariables?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluatedExternalModelSchema: Schema<EvaluatedExternalModel> = s.object<EvaluatedExternalModel>(
  {
    modelEndpoint: s.optional(s.string()),
    useEventVariables: s.optional(s.boolean()),
    inputVariables: s.optional(s.record(s.string(), s.string())),
    outputVariables: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
