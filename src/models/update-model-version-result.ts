import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modelTypeSchema, type ModelType } from "./model-type.js";

export type UpdateModelVersionResult = {
  /** The model ID. */
  modelId?: string;
  /** The model type. */
  modelType?: ModelType;
  /** The model version number of the model version updated. */
  modelVersionNumber?: string;
  /** The status of the updated model version. */
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateModelVersionResultSchema: Schema<UpdateModelVersionResult> =
  s.object<UpdateModelVersionResult>(
    {
      modelId: s.optional(s.string()),
      modelType: s.optional(s.lazy(() => modelTypeSchema)),
      modelVersionNumber: s.optional(s.string()),
      status: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
