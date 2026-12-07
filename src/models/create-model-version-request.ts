import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { externalEventsDetailSchema, type ExternalEventsDetail } from "./external-events-detail.js";
import { ingestedEventsDetailSchema, type IngestedEventsDetail } from "./ingested-events-detail.js";
import { modelTypeSchema, type ModelType } from "./model-type.js";
import { tagSchema, type Tag } from "./tag.js";
import { trainingDataSchemaSchema, type TrainingDataSchema } from "./training-data-schema.js";
import { trainingDataSourceSchema, type TrainingDataSource } from "./training-data-source.js";

export type CreateModelVersionRequest = {
  /** The model ID. */
  modelId: string;
  /** The model type. */
  modelType: ModelType;
  /** The training data source location in Amazon S3. */
  trainingDataSource: TrainingDataSource;
  trainingDataSchema: TrainingDataSchema;
  externalEventsDetail?: ExternalEventsDetail;
  ingestedEventsDetail?: IngestedEventsDetail;
  /** A collection of key and value pairs. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createModelVersionRequestSchema: Schema<CreateModelVersionRequest> =
  s.object<CreateModelVersionRequest>(
    {
      modelId: s.string(),
      modelType: modelTypeSchema,
      trainingDataSource: trainingDataSourceSchema,
      trainingDataSchema: trainingDataSchemaSchema,
      externalEventsDetail: s.optional(s.lazy(() => externalEventsDetailSchema)),
      ingestedEventsDetail: s.optional(s.lazy(() => ingestedEventsDetailSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  );
