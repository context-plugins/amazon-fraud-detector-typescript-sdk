import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutLabel = {
  AwsHawksNestServiceFacadePutLabel: "AWSHawksNestServiceFacade.PutLabel",
} as const;
export type XAmzTargetPutLabel = (typeof XAmzTargetPutLabel)[keyof typeof XAmzTargetPutLabel] | (string & {});

export const xAmzTargetPutLabelSchema: EnumSchema<XAmzTargetPutLabel> =
  s.enumOf<XAmzTargetPutLabel>(XAmzTargetPutLabel);
