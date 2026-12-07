import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonFraudDetectorModelVersionApi = {
  AwsHawksNestServiceFacadeCreateModelVersion: "AWSHawksNestServiceFacade.CreateModelVersion",
} as const;
export type XAmzTargetAmazonFraudDetectorModelVersionApi =
  | (typeof XAmzTargetAmazonFraudDetectorModelVersionApi)[keyof typeof XAmzTargetAmazonFraudDetectorModelVersionApi]
  | (string & {});

export const xAmzTargetAmazonFraudDetectorModelVersionApiSchema: EnumSchema<XAmzTargetAmazonFraudDetectorModelVersionApi> =
  s.enumOf<XAmzTargetAmazonFraudDetectorModelVersionApi>(XAmzTargetAmazonFraudDetectorModelVersionApi);
