import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonFraudDetectorVariableApi = {
  AwsHawksNestServiceFacadeBatchCreateVariable: "AWSHawksNestServiceFacade.BatchCreateVariable",
} as const;
export type XAmzTargetAmazonFraudDetectorVariableApi =
  | (typeof XAmzTargetAmazonFraudDetectorVariableApi)[keyof typeof XAmzTargetAmazonFraudDetectorVariableApi]
  | (string & {});

export const xAmzTargetAmazonFraudDetectorVariableApiSchema: EnumSchema<XAmzTargetAmazonFraudDetectorVariableApi> =
  s.enumOf<XAmzTargetAmazonFraudDetectorVariableApi>(XAmzTargetAmazonFraudDetectorVariableApi);
