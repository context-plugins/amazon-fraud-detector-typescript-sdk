import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modelEndpointStatusSchema, type ModelEndpointStatus } from "./model-endpoint-status.js";
import { modelInputConfigurationSchema, type ModelInputConfiguration } from "./model-input-configuration.js";
import {
  modelOutputConfigurationSchema,
  type ModelOutputConfiguration,
} from "./model-output-configuration.js";
import { modelSourceSchema, type ModelSource } from "./model-source.js";

export type ExternalModel = {
  /** The Amazon SageMaker model endpoints. */
  modelEndpoint?: string;
  /** The source of the model. */
  modelSource?: ModelSource;
  /** The role used to invoke the model. */
  invokeModelEndpointRoleArn?: string;
  inputConfiguration?: ModelInputConfiguration;
  outputConfiguration?: ModelOutputConfiguration;
  /** The Amazon Fraud Detector status for the external model endpoint */
  modelEndpointStatus?: ModelEndpointStatus;
  /** Timestamp of when the model was last updated. */
  lastUpdatedTime?: string;
  /** Timestamp of when the model was last created. */
  createdTime?: string;
  /** The model ARN. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const externalModelSchema: Schema<ExternalModel> = s.object<ExternalModel>(
  {
    modelEndpoint: s.optional(s.string()),
    modelSource: s.optional(s.lazy(() => modelSourceSchema)),
    invokeModelEndpointRoleArn: s.optional(s.string()),
    inputConfiguration: s.optional(s.lazy(() => modelInputConfigurationSchema)),
    outputConfiguration: s.optional(s.lazy(() => modelOutputConfigurationSchema)),
    modelEndpointStatus: s.optional(s.lazy(() => modelEndpointStatusSchema)),
    lastUpdatedTime: s.optional(s.string()),
    createdTime: s.optional(s.string()),
    arn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
