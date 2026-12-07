import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutEntityType = {
  AwsHawksNestServiceFacadePutEntityType: "AWSHawksNestServiceFacade.PutEntityType",
} as const;
export type XAmzTargetPutEntityType =
  | (typeof XAmzTargetPutEntityType)[keyof typeof XAmzTargetPutEntityType]
  | (string & {});

export const xAmzTargetPutEntityTypeSchema: EnumSchema<XAmzTargetPutEntityType> =
  s.enumOf<XAmzTargetPutEntityType>(XAmzTargetPutEntityType);
