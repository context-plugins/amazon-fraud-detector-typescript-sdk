import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonFraudDetectorExternalModelApi = {
  AwsHawksNestServiceFacadeDeleteExternalModel: "AWSHawksNestServiceFacade.DeleteExternalModel",
} as const;
export type XAmzTargetAmazonFraudDetectorExternalModelApi =
  | (typeof XAmzTargetAmazonFraudDetectorExternalModelApi)[keyof typeof XAmzTargetAmazonFraudDetectorExternalModelApi]
  | (string & {});

export const xAmzTargetAmazonFraudDetectorExternalModelApiSchema: EnumSchema<XAmzTargetAmazonFraudDetectorExternalModelApi> =
  s.enumOf<XAmzTargetAmazonFraudDetectorExternalModelApi>(XAmzTargetAmazonFraudDetectorExternalModelApi);
