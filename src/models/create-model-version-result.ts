import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modelTypeSchema, type ModelType } from "./model-type.js";

export type CreateModelVersionResult = {
  /** The model ID. */
  modelId?: string;
  /** The model type. */
  modelType?: ModelType;
  /** The model version number of the model version created. */
  modelVersionNumber?: string;
  /** The model version status. */
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createModelVersionResultSchema: Schema<CreateModelVersionResult> =
  s.object<CreateModelVersionResult>(
    {
      modelId: s.optional(s.string()),
      modelType: s.optional(s.lazy(() => modelTypeSchema)),
      modelVersionNumber: s.optional(s.string()),
      status: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
