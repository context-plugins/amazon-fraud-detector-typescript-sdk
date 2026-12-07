import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListEventPredictions = {
  AwsHawksNestServiceFacadeListEventPredictions: "AWSHawksNestServiceFacade.ListEventPredictions",
} as const;
export type XAmzTargetListEventPredictions =
  | (typeof XAmzTargetListEventPredictions)[keyof typeof XAmzTargetListEventPredictions]
  | (string & {});

export const xAmzTargetListEventPredictionsSchema: EnumSchema<XAmzTargetListEventPredictions> =
  s.enumOf<XAmzTargetListEventPredictions>(XAmzTargetListEventPredictions);
