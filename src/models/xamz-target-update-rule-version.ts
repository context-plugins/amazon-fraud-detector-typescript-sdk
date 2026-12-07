import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateRuleVersion = {
  AwsHawksNestServiceFacadeUpdateRuleVersion: "AWSHawksNestServiceFacade.UpdateRuleVersion",
} as const;
export type XAmzTargetUpdateRuleVersion =
  | (typeof XAmzTargetUpdateRuleVersion)[keyof typeof XAmzTargetUpdateRuleVersion]
  | (string & {});

export const xAmzTargetUpdateRuleVersionSchema: EnumSchema<XAmzTargetUpdateRuleVersion> =
  s.enumOf<XAmzTargetUpdateRuleVersion>(XAmzTargetUpdateRuleVersion);
