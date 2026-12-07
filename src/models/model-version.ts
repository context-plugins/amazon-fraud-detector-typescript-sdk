import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modelTypeSchema, type ModelType } from "./model-type.js";

export type ModelVersion = {
  /** The model ID. */
  modelId: string;
  /** The model type. */
  modelType: ModelType;
  /** The model version number. */
  modelVersionNumber: string;
  /** The model version ARN. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modelVersionSchema: Schema<ModelVersion> = s.object<ModelVersion>(
  {
    modelId: s.string(),
    modelType: modelTypeSchema,
    modelVersionNumber: s.string(),
    arn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
