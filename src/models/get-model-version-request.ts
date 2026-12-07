import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modelTypeSchema, type ModelType } from "./model-type.js";

export type GetModelVersionRequest = {
  /** The model ID. */
  modelId: string;
  /** The model type. */
  modelType: ModelType;
  /** The model version number. */
  modelVersionNumber: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getModelVersionRequestSchema: Schema<GetModelVersionRequest> = s.object<GetModelVersionRequest>(
  {
    modelId: s.string(),
    modelType: modelTypeSchema,
    modelVersionNumber: s.string(),
  },
  { additionalProperties: s.json() },
);
