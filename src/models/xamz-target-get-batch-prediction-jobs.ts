import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetBatchPredictionJobs = {
  AwsHawksNestServiceFacadeGetBatchPredictionJobs: "AWSHawksNestServiceFacade.GetBatchPredictionJobs",
} as const;
export type XAmzTargetGetBatchPredictionJobs =
  | (typeof XAmzTargetGetBatchPredictionJobs)[keyof typeof XAmzTargetGetBatchPredictionJobs]
  | (string & {});

export const xAmzTargetGetBatchPredictionJobsSchema: EnumSchema<XAmzTargetGetBatchPredictionJobs> =
  s.enumOf<XAmzTargetGetBatchPredictionJobs>(XAmzTargetGetBatchPredictionJobs);
