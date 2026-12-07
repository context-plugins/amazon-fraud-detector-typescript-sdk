import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutDetector = {
  AwsHawksNestServiceFacadePutDetector: "AWSHawksNestServiceFacade.PutDetector",
} as const;
export type XAmzTargetPutDetector =
  | (typeof XAmzTargetPutDetector)[keyof typeof XAmzTargetPutDetector]
  | (string & {});

export const xAmzTargetPutDetectorSchema: EnumSchema<XAmzTargetPutDetector> =
  s.enumOf<XAmzTargetPutDetector>(XAmzTargetPutDetector);
