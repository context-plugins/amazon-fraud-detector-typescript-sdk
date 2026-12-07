import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteList = {
  AwsHawksNestServiceFacadeDeleteList: "AWSHawksNestServiceFacade.DeleteList",
} as const;
export type XAmzTargetDeleteList =
  | (typeof XAmzTargetDeleteList)[keyof typeof XAmzTargetDeleteList]
  | (string & {});

export const xAmzTargetDeleteListSchema: EnumSchema<XAmzTargetDeleteList> =
  s.enumOf<XAmzTargetDeleteList>(XAmzTargetDeleteList);
