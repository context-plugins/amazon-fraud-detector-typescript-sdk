import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetRules = {
  AwsHawksNestServiceFacadeGetRules: "AWSHawksNestServiceFacade.GetRules",
} as const;
export type XAmzTargetGetRules = (typeof XAmzTargetGetRules)[keyof typeof XAmzTargetGetRules] | (string & {});

export const xAmzTargetGetRulesSchema: EnumSchema<XAmzTargetGetRules> =
  s.enumOf<XAmzTargetGetRules>(XAmzTargetGetRules);
