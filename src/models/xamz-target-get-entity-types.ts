import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetEntityTypes = {
  AwsHawksNestServiceFacadeGetEntityTypes: "AWSHawksNestServiceFacade.GetEntityTypes",
} as const;
export type XAmzTargetGetEntityTypes =
  | (typeof XAmzTargetGetEntityTypes)[keyof typeof XAmzTargetGetEntityTypes]
  | (string & {});

export const xAmzTargetGetEntityTypesSchema: EnumSchema<XAmzTargetGetEntityTypes> =
  s.enumOf<XAmzTargetGetEntityTypes>(XAmzTargetGetEntityTypes);
