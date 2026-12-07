import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The new status. The only supported values are ACTIVE and INACTIVE */
export const StatusAmazonFraudDetectorOperationsApi = {
  Draft: "DRAFT",
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type StatusAmazonFraudDetectorOperationsApi =
  | (typeof StatusAmazonFraudDetectorOperationsApi)[keyof typeof StatusAmazonFraudDetectorOperationsApi]
  | (string & {});

export const statusAmazonFraudDetectorOperationsApiSchema: EnumSchema<StatusAmazonFraudDetectorOperationsApi> =
  s.enumOf<StatusAmazonFraudDetectorOperationsApi>(StatusAmazonFraudDetectorOperationsApi);
