import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonFraudDetectorPredictionsApi = {
  AwsHawksNestServiceFacadeGetEventPrediction: "AWSHawksNestServiceFacade.GetEventPrediction",
} as const;
export type XAmzTargetAmazonFraudDetectorPredictionsApi =
  | (typeof XAmzTargetAmazonFraudDetectorPredictionsApi)[keyof typeof XAmzTargetAmazonFraudDetectorPredictionsApi]
  | (string & {});

export const xAmzTargetAmazonFraudDetectorPredictionsApiSchema: EnumSchema<XAmzTargetAmazonFraudDetectorPredictionsApi> =
  s.enumOf<XAmzTargetAmazonFraudDetectorPredictionsApi>(XAmzTargetAmazonFraudDetectorPredictionsApi);
