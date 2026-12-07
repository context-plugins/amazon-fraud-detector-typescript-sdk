import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonFraudDetectorEntityTypeApi = {
  AwsHawksNestServiceFacadeDeleteEntityType: "AWSHawksNestServiceFacade.DeleteEntityType",
} as const;
export type XAmzTargetAmazonFraudDetectorEntityTypeApi =
  | (typeof XAmzTargetAmazonFraudDetectorEntityTypeApi)[keyof typeof XAmzTargetAmazonFraudDetectorEntityTypeApi]
  | (string & {});

export const xAmzTargetAmazonFraudDetectorEntityTypeApiSchema: EnumSchema<XAmzTargetAmazonFraudDetectorEntityTypeApi> =
  s.enumOf<XAmzTargetAmazonFraudDetectorEntityTypeApi>(XAmzTargetAmazonFraudDetectorEntityTypeApi);
