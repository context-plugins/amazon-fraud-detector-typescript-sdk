import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetEventPredictionMetadata = {
  AwsHawksNestServiceFacadeGetEventPredictionMetadata: "AWSHawksNestServiceFacade.GetEventPredictionMetadata",
} as const;
export type XAmzTargetGetEventPredictionMetadata =
  | (typeof XAmzTargetGetEventPredictionMetadata)[keyof typeof XAmzTargetGetEventPredictionMetadata]
  | (string & {});

export const xAmzTargetGetEventPredictionMetadataSchema: EnumSchema<XAmzTargetGetEventPredictionMetadata> =
  s.enumOf<XAmzTargetGetEventPredictionMetadata>(XAmzTargetGetEventPredictionMetadata);
