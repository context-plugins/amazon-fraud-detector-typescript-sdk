import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonFraudDetectorModelsApi = {
  AwsHawksNestServiceFacadeCreateModel: "AWSHawksNestServiceFacade.CreateModel",
} as const;
export type XAmzTargetAmazonFraudDetectorModelsApi =
  | (typeof XAmzTargetAmazonFraudDetectorModelsApi)[keyof typeof XAmzTargetAmazonFraudDetectorModelsApi]
  | (string & {});

export const xAmzTargetAmazonFraudDetectorModelsApiSchema: EnumSchema<XAmzTargetAmazonFraudDetectorModelsApi> =
  s.enumOf<XAmzTargetAmazonFraudDetectorModelsApi>(XAmzTargetAmazonFraudDetectorModelsApi);
