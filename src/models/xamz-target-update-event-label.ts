import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateEventLabel = {
  AwsHawksNestServiceFacadeUpdateEventLabel: "AWSHawksNestServiceFacade.UpdateEventLabel",
} as const;
export type XAmzTargetUpdateEventLabel =
  | (typeof XAmzTargetUpdateEventLabel)[keyof typeof XAmzTargetUpdateEventLabel]
  | (string & {});

export const xAmzTargetUpdateEventLabelSchema: EnumSchema<XAmzTargetUpdateEventLabel> =
  s.enumOf<XAmzTargetUpdateEventLabel>(XAmzTargetUpdateEventLabel);
