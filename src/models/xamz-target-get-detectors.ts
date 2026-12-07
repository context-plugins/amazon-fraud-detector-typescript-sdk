import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetDetectors = {
  AwsHawksNestServiceFacadeGetDetectors: "AWSHawksNestServiceFacade.GetDetectors",
} as const;
export type XAmzTargetGetDetectors =
  | (typeof XAmzTargetGetDetectors)[keyof typeof XAmzTargetGetDetectors]
  | (string & {});

export const xAmzTargetGetDetectorsSchema: EnumSchema<XAmzTargetGetDetectors> =
  s.enumOf<XAmzTargetGetDetectors>(XAmzTargetGetDetectors);
