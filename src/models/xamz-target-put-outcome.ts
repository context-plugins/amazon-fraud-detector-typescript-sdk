import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutOutcome = {
  AwsHawksNestServiceFacadePutOutcome: "AWSHawksNestServiceFacade.PutOutcome",
} as const;
export type XAmzTargetPutOutcome =
  | (typeof XAmzTargetPutOutcome)[keyof typeof XAmzTargetPutOutcome]
  | (string & {});

export const xAmzTargetPutOutcomeSchema: EnumSchema<XAmzTargetPutOutcome> =
  s.enumOf<XAmzTargetPutOutcome>(XAmzTargetPutOutcome);
