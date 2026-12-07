import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteBatchPredictionJob = {
  AwsHawksNestServiceFacadeDeleteBatchPredictionJob: "AWSHawksNestServiceFacade.DeleteBatchPredictionJob",
} as const;
export type XAmzTargetDeleteBatchPredictionJob =
  | (typeof XAmzTargetDeleteBatchPredictionJob)[keyof typeof XAmzTargetDeleteBatchPredictionJob]
  | (string & {});

export const xAmzTargetDeleteBatchPredictionJobSchema: EnumSchema<XAmzTargetDeleteBatchPredictionJob> =
  s.enumOf<XAmzTargetDeleteBatchPredictionJob>(XAmzTargetDeleteBatchPredictionJob);
