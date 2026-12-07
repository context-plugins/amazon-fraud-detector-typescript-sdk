import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The detector version status. */
export const StatusAmazonFraudDetectorDetectorsApi = {
  Draft: "DRAFT",
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type StatusAmazonFraudDetectorDetectorsApi =
  | (typeof StatusAmazonFraudDetectorDetectorsApi)[keyof typeof StatusAmazonFraudDetectorDetectorsApi]
  | (string & {});

export const statusAmazonFraudDetectorDetectorsApiSchema: EnumSchema<StatusAmazonFraudDetectorDetectorsApi> =
  s.enumOf<StatusAmazonFraudDetectorDetectorsApi>(StatusAmazonFraudDetectorDetectorsApi);
