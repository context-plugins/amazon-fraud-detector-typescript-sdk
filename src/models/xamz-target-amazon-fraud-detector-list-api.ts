import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonFraudDetectorListApi = {
  AwsHawksNestServiceFacadeCreateList: "AWSHawksNestServiceFacade.CreateList",
} as const;
export type XAmzTargetAmazonFraudDetectorListApi =
  | (typeof XAmzTargetAmazonFraudDetectorListApi)[keyof typeof XAmzTargetAmazonFraudDetectorListApi]
  | (string & {});

export const xAmzTargetAmazonFraudDetectorListApiSchema: EnumSchema<XAmzTargetAmazonFraudDetectorListApi> =
  s.enumOf<XAmzTargetAmazonFraudDetectorListApi>(XAmzTargetAmazonFraudDetectorListApi);
