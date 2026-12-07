import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateVariable = {
  AwsHawksNestServiceFacadeUpdateVariable: "AWSHawksNestServiceFacade.UpdateVariable",
} as const;
export type XAmzTargetUpdateVariable =
  | (typeof XAmzTargetUpdateVariable)[keyof typeof XAmzTargetUpdateVariable]
  | (string & {});

export const xAmzTargetUpdateVariableSchema: EnumSchema<XAmzTargetUpdateVariable> =
  s.enumOf<XAmzTargetUpdateVariable>(XAmzTargetUpdateVariable);
