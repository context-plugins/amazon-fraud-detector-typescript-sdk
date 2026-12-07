import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateBatchPredictionJob = {
  AwsHawksNestServiceFacadeCreateBatchPredictionJob: "AWSHawksNestServiceFacade.CreateBatchPredictionJob",
} as const;
export type XAmzTargetCreateBatchPredictionJob =
  | (typeof XAmzTargetCreateBatchPredictionJob)[keyof typeof XAmzTargetCreateBatchPredictionJob]
  | (string & {});

export const xAmzTargetCreateBatchPredictionJobSchema: EnumSchema<XAmzTargetCreateBatchPredictionJob> =
  s.enumOf<XAmzTargetCreateBatchPredictionJob>(XAmzTargetCreateBatchPredictionJob);
