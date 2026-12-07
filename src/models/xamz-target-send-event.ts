import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSendEvent = {
  AwsHawksNestServiceFacadeSendEvent: "AWSHawksNestServiceFacade.SendEvent",
} as const;
export type XAmzTargetSendEvent =
  | (typeof XAmzTargetSendEvent)[keyof typeof XAmzTargetSendEvent]
  | (string & {});

export const xAmzTargetSendEventSchema: EnumSchema<XAmzTargetSendEvent> =
  s.enumOf<XAmzTargetSendEvent>(XAmzTargetSendEvent);
