import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonFraudDetectorDetectorsApi = {
  AwsHawksNestServiceFacadeDeleteDetector: "AWSHawksNestServiceFacade.DeleteDetector",
} as const;
export type XAmzTargetAmazonFraudDetectorDetectorsApi =
  | (typeof XAmzTargetAmazonFraudDetectorDetectorsApi)[keyof typeof XAmzTargetAmazonFraudDetectorDetectorsApi]
  | (string & {});

export const xAmzTargetAmazonFraudDetectorDetectorsApiSchema: EnumSchema<XAmzTargetAmazonFraudDetectorDetectorsApi> =
  s.enumOf<XAmzTargetAmazonFraudDetectorDetectorsApi>(XAmzTargetAmazonFraudDetectorDetectorsApi);
