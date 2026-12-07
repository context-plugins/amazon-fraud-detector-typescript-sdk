import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteModel = {
  AwsHawksNestServiceFacadeDeleteModel: "AWSHawksNestServiceFacade.DeleteModel",
} as const;
export type XAmzTargetDeleteModel =
  | (typeof XAmzTargetDeleteModel)[keyof typeof XAmzTargetDeleteModel]
  | (string & {});

export const xAmzTargetDeleteModelSchema: EnumSchema<XAmzTargetDeleteModel> =
  s.enumOf<XAmzTargetDeleteModel>(XAmzTargetDeleteModel);
