import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modelTypeSchema, type ModelType } from "./model-type.js";

export type Model = {
  /** The model ID. */
  modelId?: string;
  /** The model type. */
  modelType?: ModelType;
  /** The model description. */
  description?: string;
  /** The name of the event type. */
  eventTypeName?: string;
  /** Timestamp of when the model was created. */
  createdTime?: string;
  /** Timestamp of last time the model was updated. */
  lastUpdatedTime?: string;
  /** The ARN of the model. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modelSchema: Schema<Model> = s.object<Model>(
  {
    modelId: s.optional(s.string()),
    modelType: s.optional(s.lazy(() => modelTypeSchema)),
    description: s.optional(s.string()),
    eventTypeName: s.optional(s.string()),
    createdTime: s.optional(s.string()),
    lastUpdatedTime: s.optional(s.string()),
    arn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
