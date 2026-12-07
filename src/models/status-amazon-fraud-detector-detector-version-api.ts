import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the detector version. */
export const StatusAmazonFraudDetectorDetectorVersionApi = {
  Draft: "DRAFT",
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type StatusAmazonFraudDetectorDetectorVersionApi =
  | (typeof StatusAmazonFraudDetectorDetectorVersionApi)[keyof typeof StatusAmazonFraudDetectorDetectorVersionApi]
  | (string & {});

export const statusAmazonFraudDetectorDetectorVersionApiSchema: EnumSchema<StatusAmazonFraudDetectorDetectorVersionApi> =
  s.enumOf<StatusAmazonFraudDetectorDetectorVersionApi>(StatusAmazonFraudDetectorDetectorVersionApi);
