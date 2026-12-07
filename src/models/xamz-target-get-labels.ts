import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetLabels = {
  AwsHawksNestServiceFacadeGetLabels: "AWSHawksNestServiceFacade.GetLabels",
} as const;
export type XAmzTargetGetLabels =
  | (typeof XAmzTargetGetLabels)[keyof typeof XAmzTargetGetLabels]
  | (string & {});

export const xAmzTargetGetLabelsSchema: EnumSchema<XAmzTargetGetLabels> =
  s.enumOf<XAmzTargetGetLabels>(XAmzTargetGetLabels);
