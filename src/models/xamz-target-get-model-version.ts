import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetModelVersion = {
  AwsHawksNestServiceFacadeGetModelVersion: "AWSHawksNestServiceFacade.GetModelVersion",
} as const;
export type XAmzTargetGetModelVersion =
  | (typeof XAmzTargetGetModelVersion)[keyof typeof XAmzTargetGetModelVersion]
  | (string & {});

export const xAmzTargetGetModelVersionSchema: EnumSchema<XAmzTargetGetModelVersion> =
  s.enumOf<XAmzTargetGetModelVersion>(XAmzTargetGetModelVersion);
