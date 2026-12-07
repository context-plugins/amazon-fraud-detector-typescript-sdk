import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateVariable = {
  AwsHawksNestServiceFacadeCreateVariable: "AWSHawksNestServiceFacade.CreateVariable",
} as const;
export type XAmzTargetCreateVariable =
  | (typeof XAmzTargetCreateVariable)[keyof typeof XAmzTargetCreateVariable]
  | (string & {});

export const xAmzTargetCreateVariableSchema: EnumSchema<XAmzTargetCreateVariable> =
  s.enumOf<XAmzTargetCreateVariable>(XAmzTargetCreateVariable);
