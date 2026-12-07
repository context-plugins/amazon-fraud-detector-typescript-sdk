import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateDetectorVersion = {
  AwsHawksNestServiceFacadeUpdateDetectorVersion: "AWSHawksNestServiceFacade.UpdateDetectorVersion",
} as const;
export type XAmzTargetUpdateDetectorVersion =
  | (typeof XAmzTargetUpdateDetectorVersion)[keyof typeof XAmzTargetUpdateDetectorVersion]
  | (string & {});

export const xAmzTargetUpdateDetectorVersionSchema: EnumSchema<XAmzTargetUpdateDetectorVersion> =
  s.enumOf<XAmzTargetUpdateDetectorVersion>(XAmzTargetUpdateDetectorVersion);
