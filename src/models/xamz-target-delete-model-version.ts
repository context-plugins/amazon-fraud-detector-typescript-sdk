import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteModelVersion = {
  AwsHawksNestServiceFacadeDeleteModelVersion: "AWSHawksNestServiceFacade.DeleteModelVersion",
} as const;
export type XAmzTargetDeleteModelVersion =
  | (typeof XAmzTargetDeleteModelVersion)[keyof typeof XAmzTargetDeleteModelVersion]
  | (string & {});

export const xAmzTargetDeleteModelVersionSchema: EnumSchema<XAmzTargetDeleteModelVersion> =
  s.enumOf<XAmzTargetDeleteModelVersion>(XAmzTargetDeleteModelVersion);
