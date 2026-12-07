import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonFraudDetectorOperationsApi = {
  AwsHawksNestServiceFacadeGetDeleteEventsByEventTypeStatus:
    "AWSHawksNestServiceFacade.GetDeleteEventsByEventTypeStatus",
} as const;
export type XAmzTargetAmazonFraudDetectorOperationsApi =
  | (typeof XAmzTargetAmazonFraudDetectorOperationsApi)[keyof typeof XAmzTargetAmazonFraudDetectorOperationsApi]
  | (string & {});

export const xAmzTargetAmazonFraudDetectorOperationsApiSchema: EnumSchema<XAmzTargetAmazonFraudDetectorOperationsApi> =
  s.enumOf<XAmzTargetAmazonFraudDetectorOperationsApi>(XAmzTargetAmazonFraudDetectorOperationsApi);
