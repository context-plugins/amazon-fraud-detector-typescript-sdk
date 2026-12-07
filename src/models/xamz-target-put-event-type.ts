import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutEventType = {
  AwsHawksNestServiceFacadePutEventType: "AWSHawksNestServiceFacade.PutEventType",
} as const;
export type XAmzTargetPutEventType =
  | (typeof XAmzTargetPutEventType)[keyof typeof XAmzTargetPutEventType]
  | (string & {});

export const xAmzTargetPutEventTypeSchema: EnumSchema<XAmzTargetPutEventType> =
  s.enumOf<XAmzTargetPutEventType>(XAmzTargetPutEventType);
