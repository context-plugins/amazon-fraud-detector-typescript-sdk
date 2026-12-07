import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonFraudDetectorDetectorVersionApiSchema,
  type StatusAmazonFraudDetectorDetectorVersionApi,
} from "./status-amazon-fraud-detector-detector-version-api.js";

export type CreateDetectorVersionResult = {
  /** The ID for the created version's parent detector. */
  detectorId?: string;
  /** The ID for the created detector. */
  detectorVersionId?: string;
  /** The status of the detector version. */
  status?: StatusAmazonFraudDetectorDetectorVersionApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDetectorVersionResultSchema: Schema<CreateDetectorVersionResult> =
  s.object<CreateDetectorVersionResult>(
    {
      detectorId: s.optional(s.string()),
      detectorVersionId: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAmazonFraudDetectorDetectorVersionApiSchema)),
    },
    { additionalProperties: s.json() },
  );
