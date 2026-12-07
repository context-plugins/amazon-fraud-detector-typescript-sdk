import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateModel = {
  AwsHawksNestServiceFacadeUpdateModel: "AWSHawksNestServiceFacade.UpdateModel",
} as const;
export type XAmzTargetUpdateModel =
  | (typeof XAmzTargetUpdateModel)[keyof typeof XAmzTargetUpdateModel]
  | (string & {});

export const xAmzTargetUpdateModelSchema: EnumSchema<XAmzTargetUpdateModel> =
  s.enumOf<XAmzTargetUpdateModel>(XAmzTargetUpdateModel);
