import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modelTypeSchema, type ModelType } from "./model-type.js";

export type UpdateModelRequest = {
  /** The model ID. */
  modelId: string;
  /** The model type. */
  modelType: ModelType;
  /** The new model description. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateModelRequestSchema: Schema<UpdateModelRequest> = s.object<UpdateModelRequest>(
  {
    modelId: s.string(),
    modelType: modelTypeSchema,
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
