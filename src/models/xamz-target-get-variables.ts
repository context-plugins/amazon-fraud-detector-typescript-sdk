import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetVariables = {
  AwsHawksNestServiceFacadeGetVariables: "AWSHawksNestServiceFacade.GetVariables",
} as const;
export type XAmzTargetGetVariables =
  | (typeof XAmzTargetGetVariables)[keyof typeof XAmzTargetGetVariables]
  | (string & {});

export const xAmzTargetGetVariablesSchema: EnumSchema<XAmzTargetGetVariables> =
  s.enumOf<XAmzTargetGetVariables>(XAmzTargetGetVariables);
