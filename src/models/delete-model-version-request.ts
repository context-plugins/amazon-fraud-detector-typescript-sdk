import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  modelTypeDeleteModelVersionRequestSchema,
  type ModelTypeDeleteModelVersionRequest,
} from "./model-type-delete-model-version-request.js";

export type DeleteModelVersionRequest = {
  /** The model ID of the model version to delete. */
  modelId: string;
  /** The model type of the model version to delete. */
  modelType: ModelTypeDeleteModelVersionRequest;
  /** The model version number of the model version to delete. */
  modelVersionNumber: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteModelVersionRequestSchema: Schema<DeleteModelVersionRequest> =
  s.object<DeleteModelVersionRequest>(
    {
      modelId: s.string(),
      modelType: modelTypeDeleteModelVersionRequestSchema,
      modelVersionNumber: s.string(),
    },
    { additionalProperties: s.json() },
  );
