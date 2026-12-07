import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateRuleMetadata = {
  AwsHawksNestServiceFacadeUpdateRuleMetadata: "AWSHawksNestServiceFacade.UpdateRuleMetadata",
} as const;
export type XAmzTargetUpdateRuleMetadata =
  | (typeof XAmzTargetUpdateRuleMetadata)[keyof typeof XAmzTargetUpdateRuleMetadata]
  | (string & {});

export const xAmzTargetUpdateRuleMetadataSchema: EnumSchema<XAmzTargetUpdateRuleMetadata> =
  s.enumOf<XAmzTargetUpdateRuleMetadata>(XAmzTargetUpdateRuleMetadata);
