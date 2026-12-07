import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateDetectorVersionStatus = {
  AwsHawksNestServiceFacadeUpdateDetectorVersionStatus:
    "AWSHawksNestServiceFacade.UpdateDetectorVersionStatus",
} as const;
export type XAmzTargetUpdateDetectorVersionStatus =
  | (typeof XAmzTargetUpdateDetectorVersionStatus)[keyof typeof XAmzTargetUpdateDetectorVersionStatus]
  | (string & {});

export const xAmzTargetUpdateDetectorVersionStatusSchema: EnumSchema<XAmzTargetUpdateDetectorVersionStatus> =
  s.enumOf<XAmzTargetUpdateDetectorVersionStatus>(XAmzTargetUpdateDetectorVersionStatus);
