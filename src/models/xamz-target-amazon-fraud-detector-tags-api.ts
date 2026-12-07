import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonFraudDetectorTagsApi = {
  AwsHawksNestServiceFacadeListTagsForResource: "AWSHawksNestServiceFacade.ListTagsForResource",
} as const;
export type XAmzTargetAmazonFraudDetectorTagsApi =
  | (typeof XAmzTargetAmazonFraudDetectorTagsApi)[keyof typeof XAmzTargetAmazonFraudDetectorTagsApi]
  | (string & {});

export const xAmzTargetAmazonFraudDetectorTagsApiSchema: EnumSchema<XAmzTargetAmazonFraudDetectorTagsApi> =
  s.enumOf<XAmzTargetAmazonFraudDetectorTagsApi>(XAmzTargetAmazonFraudDetectorTagsApi);
