import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonFraudDetectorEventTypesApi = {
  AwsHawksNestServiceFacadeDeleteEventType: "AWSHawksNestServiceFacade.DeleteEventType",
} as const;
export type XAmzTargetAmazonFraudDetectorEventTypesApi =
  | (typeof XAmzTargetAmazonFraudDetectorEventTypesApi)[keyof typeof XAmzTargetAmazonFraudDetectorEventTypesApi]
  | (string & {});

export const xAmzTargetAmazonFraudDetectorEventTypesApiSchema: EnumSchema<XAmzTargetAmazonFraudDetectorEventTypesApi> =
  s.enumOf<XAmzTargetAmazonFraudDetectorEventTypesApi>(XAmzTargetAmazonFraudDetectorEventTypesApi);
