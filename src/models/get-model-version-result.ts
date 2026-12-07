import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { externalEventsDetailSchema, type ExternalEventsDetail } from "./external-events-detail.js";
import { ingestedEventsDetailSchema, type IngestedEventsDetail } from "./ingested-events-detail.js";
import { modelTypeSchema, type ModelType } from "./model-type.js";
import { trainingDataSchemaSchema, type TrainingDataSchema } from "./training-data-schema.js";
import {
  trainingDataSourceGetModelVersionResultSchema,
  type TrainingDataSourceGetModelVersionResult,
} from "./training-data-source-get-model-version-result.js";

export type GetModelVersionResult = {
  /** The model ID. */
  modelId?: string;
  /** The model type. */
  modelType?: ModelType;
  /** The model version number. */
  modelVersionNumber?: string;
  /** The training data source. */
  trainingDataSource?: TrainingDataSourceGetModelVersionResult;
  trainingDataSchema?: TrainingDataSchema;
  externalEventsDetail?: ExternalEventsDetail;
  ingestedEventsDetail?: IngestedEventsDetail;
  /**
   * The model version status. Possible values are: TRAINING_IN_PROGRESS TRAINING_COMPLETE
   * ACTIVATE_REQUESTED ACTIVATE_IN_PROGRESS ACTIVE INACTIVATE_REQUESTED INACTIVATE_IN_PROGRESS
   * INACTIVE ERROR
   */
  status?: string;
  /** The model version ARN. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getModelVersionResultSchema: Schema<GetModelVersionResult> = s.object<GetModelVersionResult>(
  {
    modelId: s.optional(s.string()),
    modelType: s.optional(s.lazy(() => modelTypeSchema)),
    modelVersionNumber: s.optional(s.string()),
    trainingDataSource: s.optional(s.lazy(() => trainingDataSourceGetModelVersionResultSchema)),
    trainingDataSchema: s.optional(s.lazy(() => trainingDataSchemaSchema)),
    externalEventsDetail: s.optional(s.lazy(() => externalEventsDetailSchema)),
    ingestedEventsDetail: s.optional(s.lazy(() => ingestedEventsDetailSchema)),
    status: s.optional(s.string()),
    arn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
