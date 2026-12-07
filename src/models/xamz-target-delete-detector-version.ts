import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteDetectorVersion = {
  AwsHawksNestServiceFacadeDeleteDetectorVersion: "AWSHawksNestServiceFacade.DeleteDetectorVersion",
} as const;
export type XAmzTargetDeleteDetectorVersion =
  | (typeof XAmzTargetDeleteDetectorVersion)[keyof typeof XAmzTargetDeleteDetectorVersion]
  | (string & {});

export const xAmzTargetDeleteDetectorVersionSchema: EnumSchema<XAmzTargetDeleteDetectorVersion> =
  s.enumOf<XAmzTargetDeleteDetectorVersion>(XAmzTargetDeleteDetectorVersion);
