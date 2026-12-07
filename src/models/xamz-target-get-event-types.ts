import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetEventTypes = {
  AwsHawksNestServiceFacadeGetEventTypes: "AWSHawksNestServiceFacade.GetEventTypes",
} as const;
export type XAmzTargetGetEventTypes =
  | (typeof XAmzTargetGetEventTypes)[keyof typeof XAmzTargetGetEventTypes]
  | (string & {});

export const xAmzTargetGetEventTypesSchema: EnumSchema<XAmzTargetGetEventTypes> =
  s.enumOf<XAmzTargetGetEventTypes>(XAmzTargetGetEventTypes);
