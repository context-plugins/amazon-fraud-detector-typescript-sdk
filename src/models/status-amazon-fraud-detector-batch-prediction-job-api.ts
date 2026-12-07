import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The batch prediction status. */
export const StatusAmazonFraudDetectorBatchPredictionJobApi = {
  InProgressInitializing: "IN_PROGRESS_INITIALIZING",
  InProgress: "IN_PROGRESS",
  CancelInProgress: "CANCEL_IN_PROGRESS",
  Canceled: "CANCELED",
  Complete: "COMPLETE",
  Failed: "FAILED",
} as const;
export type StatusAmazonFraudDetectorBatchPredictionJobApi =
  | (typeof StatusAmazonFraudDetectorBatchPredictionJobApi)[keyof typeof StatusAmazonFraudDetectorBatchPredictionJobApi]
  | (string & {});

export const statusAmazonFraudDetectorBatchPredictionJobApiSchema: EnumSchema<StatusAmazonFraudDetectorBatchPredictionJobApi> =
  s.enumOf<StatusAmazonFraudDetectorBatchPredictionJobApi>(StatusAmazonFraudDetectorBatchPredictionJobApi);
