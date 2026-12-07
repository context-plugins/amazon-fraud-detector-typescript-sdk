import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateModelVersionStatus = {
  AwsHawksNestServiceFacadeUpdateModelVersionStatus: "AWSHawksNestServiceFacade.UpdateModelVersionStatus",
} as const;
export type XAmzTargetUpdateModelVersionStatus =
  | (typeof XAmzTargetUpdateModelVersionStatus)[keyof typeof XAmzTargetUpdateModelVersionStatus]
  | (string & {});

export const xAmzTargetUpdateModelVersionStatusSchema: EnumSchema<XAmzTargetUpdateModelVersionStatus> =
  s.enumOf<XAmzTargetUpdateModelVersionStatus>(XAmzTargetUpdateModelVersionStatus);
