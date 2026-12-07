import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteVariable = {
  AwsHawksNestServiceFacadeDeleteVariable: "AWSHawksNestServiceFacade.DeleteVariable",
} as const;
export type XAmzTargetDeleteVariable =
  | (typeof XAmzTargetDeleteVariable)[keyof typeof XAmzTargetDeleteVariable]
  | (string & {});

export const xAmzTargetDeleteVariableSchema: EnumSchema<XAmzTargetDeleteVariable> =
  s.enumOf<XAmzTargetDeleteVariable>(XAmzTargetDeleteVariable);
