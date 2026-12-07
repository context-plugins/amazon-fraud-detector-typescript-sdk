import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonFraudDetectorRulesApi = {
  AwsHawksNestServiceFacadeCreateRule: "AWSHawksNestServiceFacade.CreateRule",
} as const;
export type XAmzTargetAmazonFraudDetectorRulesApi =
  | (typeof XAmzTargetAmazonFraudDetectorRulesApi)[keyof typeof XAmzTargetAmazonFraudDetectorRulesApi]
  | (string & {});

export const xAmzTargetAmazonFraudDetectorRulesApiSchema: EnumSchema<XAmzTargetAmazonFraudDetectorRulesApi> =
  s.enumOf<XAmzTargetAmazonFraudDetectorRulesApi>(XAmzTargetAmazonFraudDetectorRulesApi);
