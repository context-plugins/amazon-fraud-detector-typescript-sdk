import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteEventsByEventType = {
  AwsHawksNestServiceFacadeDeleteEventsByEventType: "AWSHawksNestServiceFacade.DeleteEventsByEventType",
} as const;
export type XAmzTargetDeleteEventsByEventType =
  | (typeof XAmzTargetDeleteEventsByEventType)[keyof typeof XAmzTargetDeleteEventsByEventType]
  | (string & {});

export const xAmzTargetDeleteEventsByEventTypeSchema: EnumSchema<XAmzTargetDeleteEventsByEventType> =
  s.enumOf<XAmzTargetDeleteEventsByEventType>(XAmzTargetDeleteEventsByEventType);
