import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonFraudDetectorOutcomeApi = {
  AwsHawksNestServiceFacadeDeleteOutcome: "AWSHawksNestServiceFacade.DeleteOutcome",
} as const;
export type XAmzTargetAmazonFraudDetectorOutcomeApi =
  | (typeof XAmzTargetAmazonFraudDetectorOutcomeApi)[keyof typeof XAmzTargetAmazonFraudDetectorOutcomeApi]
  | (string & {});

export const xAmzTargetAmazonFraudDetectorOutcomeApiSchema: EnumSchema<XAmzTargetAmazonFraudDetectorOutcomeApi> =
  s.enumOf<XAmzTargetAmazonFraudDetectorOutcomeApi>(XAmzTargetAmazonFraudDetectorOutcomeApi);
