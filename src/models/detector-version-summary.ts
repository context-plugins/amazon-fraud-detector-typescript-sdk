import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonFraudDetectorDetectorsApiSchema,
  type StatusAmazonFraudDetectorDetectorsApi,
} from "./status-amazon-fraud-detector-detectors-api.js";

export type DetectorVersionSummary = {
  /** The detector version ID. */
  detectorVersionId?: string;
  /** The detector version status. */
  status?: StatusAmazonFraudDetectorDetectorsApi;
  /** The detector version description. */
  description?: string;
  /** Timestamp of when the detector version was last updated. */
  lastUpdatedTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectorVersionSummarySchema: Schema<DetectorVersionSummary> = s.object<DetectorVersionSummary>(
  {
    detectorVersionId: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAmazonFraudDetectorDetectorsApiSchema)),
    description: s.optional(s.string()),
    lastUpdatedTime: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
