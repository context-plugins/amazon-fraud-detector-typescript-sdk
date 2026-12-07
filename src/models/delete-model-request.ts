import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  modelTypeDeleteModelRequestSchema,
  type ModelTypeDeleteModelRequest,
} from "./model-type-delete-model-request.js";

export type DeleteModelRequest = {
  /** The model ID of the model to delete. */
  modelId: string;
  /** The model type of the model to delete. */
  modelType: ModelTypeDeleteModelRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteModelRequestSchema: Schema<DeleteModelRequest> = s.object<DeleteModelRequest>(
  {
    modelId: s.string(),
    modelType: modelTypeDeleteModelRequestSchema,
  },
  { additionalProperties: s.json() },
);
