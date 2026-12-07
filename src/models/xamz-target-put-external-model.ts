import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutExternalModel = {
  AwsHawksNestServiceFacadePutExternalModel: "AWSHawksNestServiceFacade.PutExternalModel",
} as const;
export type XAmzTargetPutExternalModel =
  | (typeof XAmzTargetPutExternalModel)[keyof typeof XAmzTargetPutExternalModel]
  | (string & {});

export const xAmzTargetPutExternalModelSchema: EnumSchema<XAmzTargetPutExternalModel> =
  s.enumOf<XAmzTargetPutExternalModel>(XAmzTargetPutExternalModel);
