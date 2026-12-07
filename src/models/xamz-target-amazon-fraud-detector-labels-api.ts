import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonFraudDetectorLabelsApi = {
  AwsHawksNestServiceFacadeDeleteLabel: "AWSHawksNestServiceFacade.DeleteLabel",
} as const;
export type XAmzTargetAmazonFraudDetectorLabelsApi =
  | (typeof XAmzTargetAmazonFraudDetectorLabelsApi)[keyof typeof XAmzTargetAmazonFraudDetectorLabelsApi]
  | (string & {});

export const xAmzTargetAmazonFraudDetectorLabelsApiSchema: EnumSchema<XAmzTargetAmazonFraudDetectorLabelsApi> =
  s.enumOf<XAmzTargetAmazonFraudDetectorLabelsApi>(XAmzTargetAmazonFraudDetectorLabelsApi);
