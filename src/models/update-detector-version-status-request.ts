import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonFraudDetectorOperationsApiSchema,
  type StatusAmazonFraudDetectorOperationsApi,
} from "./status-amazon-fraud-detector-operations-api.js";

export type UpdateDetectorVersionStatusRequest = {
  /** The detector ID. */
  detectorId: string;
  /** The detector version ID. */
  detectorVersionId: string;
  /** The new status. The only supported values are ACTIVE and INACTIVE */
  status: StatusAmazonFraudDetectorOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDetectorVersionStatusRequestSchema: Schema<UpdateDetectorVersionStatusRequest> =
  s.object<UpdateDetectorVersionStatusRequest>(
    {
      detectorId: s.string(),
      detectorVersionId: s.string(),
      status: statusAmazonFraudDetectorOperationsApiSchema,
    },
    { additionalProperties: s.json() },
  );
