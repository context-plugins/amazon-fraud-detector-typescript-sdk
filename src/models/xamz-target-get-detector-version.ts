import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetDetectorVersion = {
  AwsHawksNestServiceFacadeGetDetectorVersion: "AWSHawksNestServiceFacade.GetDetectorVersion",
} as const;
export type XAmzTargetGetDetectorVersion =
  | (typeof XAmzTargetGetDetectorVersion)[keyof typeof XAmzTargetGetDetectorVersion]
  | (string & {});

export const xAmzTargetGetDetectorVersionSchema: EnumSchema<XAmzTargetGetDetectorVersion> =
  s.enumOf<XAmzTargetGetDetectorVersion>(XAmzTargetGetDetectorVersion);
