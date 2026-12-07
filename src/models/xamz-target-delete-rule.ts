import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteRule = {
  AwsHawksNestServiceFacadeDeleteRule: "AWSHawksNestServiceFacade.DeleteRule",
} as const;
export type XAmzTargetDeleteRule =
  | (typeof XAmzTargetDeleteRule)[keyof typeof XAmzTargetDeleteRule]
  | (string & {});

export const xAmzTargetDeleteRuleSchema: EnumSchema<XAmzTargetDeleteRule> =
  s.enumOf<XAmzTargetDeleteRule>(XAmzTargetDeleteRule);
