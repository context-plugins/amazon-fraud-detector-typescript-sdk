import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonFraudDetectorDetectorVersionApi = {
  AwsHawksNestServiceFacadeCreateDetectorVersion: "AWSHawksNestServiceFacade.CreateDetectorVersion",
} as const;
export type XAmzTargetAmazonFraudDetectorDetectorVersionApi =
  | (typeof XAmzTargetAmazonFraudDetectorDetectorVersionApi)[keyof typeof XAmzTargetAmazonFraudDetectorDetectorVersionApi]
  | (string & {});

export const xAmzTargetAmazonFraudDetectorDetectorVersionApiSchema: EnumSchema<XAmzTargetAmazonFraudDetectorDetectorVersionApi> =
  s.enumOf<XAmzTargetAmazonFraudDetectorDetectorVersionApi>(XAmzTargetAmazonFraudDetectorDetectorVersionApi);
