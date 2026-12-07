import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetOutcomes = {
  AwsHawksNestServiceFacadeGetOutcomes: "AWSHawksNestServiceFacade.GetOutcomes",
} as const;
export type XAmzTargetGetOutcomes =
  | (typeof XAmzTargetGetOutcomes)[keyof typeof XAmzTargetGetOutcomes]
  | (string & {});

export const xAmzTargetGetOutcomesSchema: EnumSchema<XAmzTargetGetOutcomes> =
  s.enumOf<XAmzTargetGetOutcomes>(XAmzTargetGetOutcomes);
