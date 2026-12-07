import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonFraudDetectorEventApi = {
  AwsHawksNestServiceFacadeDeleteEvent: "AWSHawksNestServiceFacade.DeleteEvent",
} as const;
export type XAmzTargetAmazonFraudDetectorEventApi =
  | (typeof XAmzTargetAmazonFraudDetectorEventApi)[keyof typeof XAmzTargetAmazonFraudDetectorEventApi]
  | (string & {});

export const xAmzTargetAmazonFraudDetectorEventApiSchema: EnumSchema<XAmzTargetAmazonFraudDetectorEventApi> =
  s.enumOf<XAmzTargetAmazonFraudDetectorEventApi>(XAmzTargetAmazonFraudDetectorEventApi);
