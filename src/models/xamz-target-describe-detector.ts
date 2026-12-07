import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeDetector = {
  AwsHawksNestServiceFacadeDescribeDetector: "AWSHawksNestServiceFacade.DescribeDetector",
} as const;
export type XAmzTargetDescribeDetector =
  | (typeof XAmzTargetDescribeDetector)[keyof typeof XAmzTargetDescribeDetector]
  | (string & {});

export const xAmzTargetDescribeDetectorSchema: EnumSchema<XAmzTargetDescribeDetector> =
  s.enumOf<XAmzTargetDescribeDetector>(XAmzTargetDescribeDetector);
