import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modelTypeSchema, type ModelType } from "./model-type.js";
import {
  statusUpdateModelVersionStatusRequestSchema,
  type StatusUpdateModelVersionStatusRequest,
} from "./status-update-model-version-status-request.js";

export type UpdateModelVersionStatusRequest = {
  /** The model ID of the model version to update. */
  modelId: string;
  /** The model type. */
  modelType: ModelType;
  /** The model version number. */
  modelVersionNumber: string;
  /** The model version status. */
  status: StatusUpdateModelVersionStatusRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateModelVersionStatusRequestSchema: Schema<UpdateModelVersionStatusRequest> =
  s.object<UpdateModelVersionStatusRequest>(
    {
      modelId: s.string(),
      modelType: modelTypeSchema,
      modelVersionNumber: s.string(),
      status: statusUpdateModelVersionStatusRequestSchema,
    },
    { additionalProperties: s.json() },
  );
