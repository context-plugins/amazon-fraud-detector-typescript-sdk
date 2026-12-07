import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modelTypeSchema, type ModelType } from "./model-type.js";

export type GetModelsRequest = {
  /** The model ID. */
  modelId?: string;
  /** The model type. */
  modelType?: ModelType;
  /** The next token for the subsequent request. */
  nextToken?: string;
  /** The maximum number of objects to return for the request. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getModelsRequestSchema: Schema<GetModelsRequest> = s.object<GetModelsRequest>(
  {
    modelId: s.optional(s.string()),
    modelType: s.optional(s.lazy(() => modelTypeSchema)),
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
