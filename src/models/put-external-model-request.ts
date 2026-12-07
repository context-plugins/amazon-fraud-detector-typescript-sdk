import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  modelEndpointStatusPutExternalModelRequestSchema,
  type ModelEndpointStatusPutExternalModelRequest,
} from "./model-endpoint-status-put-external-model-request.js";
import { modelInputConfigurationSchema, type ModelInputConfiguration } from "./model-input-configuration.js";
import {
  modelOutputConfigurationSchema,
  type ModelOutputConfiguration,
} from "./model-output-configuration.js";
import { tagSchema, type Tag } from "./tag.js";

export type PutExternalModelRequest = {
  /** The model endpoints name. */
  modelEndpoint: string;
  /** The source of the model. @default "SAGEMAKER" */
  modelSource?: "SAGEMAKER";
  /** The IAM role used to invoke the model endpoint. */
  invokeModelEndpointRoleArn: string;
  inputConfiguration: ModelInputConfiguration;
  outputConfiguration: ModelOutputConfiguration;
  /** The model endpoint’s status in Amazon Fraud Detector. */
  modelEndpointStatus: ModelEndpointStatusPutExternalModelRequest;
  /** A collection of key and value pairs. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putExternalModelRequestSchema: Schema<PutExternalModelRequest> =
  s.object<PutExternalModelRequest>(
    {
      modelEndpoint: s.string(),
      modelSource: s.defaulted(s.literal("SAGEMAKER"), "SAGEMAKER"),
      invokeModelEndpointRoleArn: s.string(),
      inputConfiguration: modelInputConfigurationSchema,
      outputConfiguration: modelOutputConfigurationSchema,
      modelEndpointStatus: modelEndpointStatusPutExternalModelRequestSchema,
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  );
