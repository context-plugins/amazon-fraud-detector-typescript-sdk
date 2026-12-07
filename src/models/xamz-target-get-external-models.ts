import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetExternalModels = {
  AwsHawksNestServiceFacadeGetExternalModels: "AWSHawksNestServiceFacade.GetExternalModels",
} as const;
export type XAmzTargetGetExternalModels =
  | (typeof XAmzTargetGetExternalModels)[keyof typeof XAmzTargetGetExternalModels]
  | (string & {});

export const xAmzTargetGetExternalModelsSchema: EnumSchema<XAmzTargetGetExternalModels> =
  s.enumOf<XAmzTargetGetExternalModels>(XAmzTargetGetExternalModels);
