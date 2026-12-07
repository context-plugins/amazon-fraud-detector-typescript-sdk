import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modelTypeSchema, type ModelType } from "./model-type.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateModelRequest = {
  /** The model ID. */
  modelId: string;
  /** The model type. */
  modelType: ModelType;
  /** The model description. */
  description?: string;
  /** The name of the event type. */
  eventTypeName: string;
  /** A collection of key and value pairs. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createModelRequestSchema: Schema<CreateModelRequest> = s.object<CreateModelRequest>(
  {
    modelId: s.string(),
    modelType: modelTypeSchema,
    description: s.optional(s.string()),
    eventTypeName: s.string(),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
  },
  { additionalProperties: s.json() },
);
