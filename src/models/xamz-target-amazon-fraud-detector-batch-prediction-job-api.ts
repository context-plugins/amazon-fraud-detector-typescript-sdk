import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonFraudDetectorBatchPredictionJobApi = {
  AwsHawksNestServiceFacadeCancelBatchPredictionJob: "AWSHawksNestServiceFacade.CancelBatchPredictionJob",
} as const;
export type XAmzTargetAmazonFraudDetectorBatchPredictionJobApi =
  | (typeof XAmzTargetAmazonFraudDetectorBatchPredictionJobApi)[keyof typeof XAmzTargetAmazonFraudDetectorBatchPredictionJobApi]
  | (string & {});

export const xAmzTargetAmazonFraudDetectorBatchPredictionJobApiSchema: EnumSchema<XAmzTargetAmazonFraudDetectorBatchPredictionJobApi> =
  s.enumOf<XAmzTargetAmazonFraudDetectorBatchPredictionJobApi>(
    XAmzTargetAmazonFraudDetectorBatchPredictionJobApi,
  );
