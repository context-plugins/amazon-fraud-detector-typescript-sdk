import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { externalEventsDetailSchema, type ExternalEventsDetail } from "./external-events-detail.js";
import { ingestedEventsDetailSchema, type IngestedEventsDetail } from "./ingested-events-detail.js";
import { modelTypeSchema, type ModelType } from "./model-type.js";
import { trainingDataSchemaSchema, type TrainingDataSchema } from "./training-data-schema.js";
import {
  trainingDataSourceModelVersionDetailSchema,
  type TrainingDataSourceModelVersionDetail,
} from "./training-data-source-model-version-detail.js";
import { trainingResultV2Schema, type TrainingResultV2 } from "./training-result-v2.js";
import { trainingResultSchema, type TrainingResult } from "./training-result.js";

export type ModelVersionDetail = {
  /** The model ID. */
  modelId?: string;
  /** The model type. */
  modelType?: ModelType;
  /** The model version number. */
  modelVersionNumber?: string;
  /** The status of the model version. */
  status?: string;
  /** The model version training data source. */
  trainingDataSource?: TrainingDataSourceModelVersionDetail;
  trainingDataSchema?: TrainingDataSchema;
  externalEventsDetail?: ExternalEventsDetail;
  ingestedEventsDetail?: IngestedEventsDetail;
  trainingResult?: TrainingResult;
  /** The timestamp when the model was last updated. */
  lastUpdatedTime?: string;
  /** The timestamp when the model was created. */
  createdTime?: string;
  /** The model version ARN. */
  arn?: string;
  trainingResultV2?: TrainingResultV2;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modelVersionDetailSchema: Schema<ModelVersionDetail> = s.object<ModelVersionDetail>(
  {
    modelId: s.optional(s.string()),
    modelType: s.optional(s.lazy(() => modelTypeSchema)),
    modelVersionNumber: s.optional(s.string()),
    status: s.optional(s.string()),
    trainingDataSource: s.optional(s.lazy(() => trainingDataSourceModelVersionDetailSchema)),
    trainingDataSchema: s.optional(s.lazy(() => trainingDataSchemaSchema)),
    externalEventsDetail: s.optional(s.lazy(() => externalEventsDetailSchema)),
    ingestedEventsDetail: s.optional(s.lazy(() => ingestedEventsDetailSchema)),
    trainingResult: s.optional(s.lazy(() => trainingResultSchema)),
    lastUpdatedTime: s.optional(s.string()),
    createdTime: s.optional(s.string()),
    arn: s.optional(s.string()),
    trainingResultV2: s.optional(s.lazy(() => trainingResultV2Schema)),
  },
  { additionalProperties: s.json() },
);
