import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetModels = {
  AwsHawksNestServiceFacadeGetModels: "AWSHawksNestServiceFacade.GetModels",
} as const;
export type XAmzTargetGetModels =
  | (typeof XAmzTargetGetModels)[keyof typeof XAmzTargetGetModels]
  | (string & {});

export const xAmzTargetGetModelsSchema: EnumSchema<XAmzTargetGetModels> =
  s.enumOf<XAmzTargetGetModels>(XAmzTargetGetModels);
