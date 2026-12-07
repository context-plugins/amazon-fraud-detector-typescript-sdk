import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { externalEventsDetailSchema, type ExternalEventsDetail } from "./external-events-detail.js";
import { ingestedEventsDetailSchema, type IngestedEventsDetail } from "./ingested-events-detail.js";
import { modelTypeSchema, type ModelType } from "./model-type.js";
import { tagSchema, type Tag } from "./tag.js";

export type UpdateModelVersionRequest = {
  /** The model ID. */
  modelId: string;
  /** The model type. */
  modelType: ModelType;
  /** The major version number. */
  majorVersionNumber: string;
  externalEventsDetail?: ExternalEventsDetail;
  ingestedEventsDetail?: IngestedEventsDetail;
  /** A collection of key and value pairs. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateModelVersionRequestSchema: Schema<UpdateModelVersionRequest> =
  s.object<UpdateModelVersionRequest>(
    {
      modelId: s.string(),
      modelType: modelTypeSchema,
      majorVersionNumber: s.string(),
      externalEventsDetail: s.optional(s.lazy(() => externalEventsDetailSchema)),
      ingestedEventsDetail: s.optional(s.lazy(() => ingestedEventsDetailSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  );
