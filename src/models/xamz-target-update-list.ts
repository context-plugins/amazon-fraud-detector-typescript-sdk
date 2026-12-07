import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateList = {
  AwsHawksNestServiceFacadeUpdateList: "AWSHawksNestServiceFacade.UpdateList",
} as const;
export type XAmzTargetUpdateList =
  | (typeof XAmzTargetUpdateList)[keyof typeof XAmzTargetUpdateList]
  | (string & {});

export const xAmzTargetUpdateListSchema: EnumSchema<XAmzTargetUpdateList> =
  s.enumOf<XAmzTargetUpdateList>(XAmzTargetUpdateList);
