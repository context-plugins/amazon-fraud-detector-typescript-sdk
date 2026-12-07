import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetEvent = {
  AwsHawksNestServiceFacadeGetEvent: "AWSHawksNestServiceFacade.GetEvent",
} as const;
export type XAmzTargetGetEvent = (typeof XAmzTargetGetEvent)[keyof typeof XAmzTargetGetEvent] | (string & {});

export const xAmzTargetGetEventSchema: EnumSchema<XAmzTargetGetEvent> =
  s.enumOf<XAmzTargetGetEvent>(XAmzTargetGetEvent);
