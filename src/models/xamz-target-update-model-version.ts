import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateModelVersion = {
  AwsHawksNestServiceFacadeUpdateModelVersion: "AWSHawksNestServiceFacade.UpdateModelVersion",
} as const;
export type XAmzTargetUpdateModelVersion =
  | (typeof XAmzTargetUpdateModelVersion)[keyof typeof XAmzTargetUpdateModelVersion]
  | (string & {});

export const xAmzTargetUpdateModelVersionSchema: EnumSchema<XAmzTargetUpdateModelVersion> =
  s.enumOf<XAmzTargetUpdateModelVersion>(XAmzTargetUpdateModelVersion);
