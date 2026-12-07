import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetBatchImportJobs = {
  AwsHawksNestServiceFacadeGetBatchImportJobs: "AWSHawksNestServiceFacade.GetBatchImportJobs",
} as const;
export type XAmzTargetGetBatchImportJobs =
  | (typeof XAmzTargetGetBatchImportJobs)[keyof typeof XAmzTargetGetBatchImportJobs]
  | (string & {});

export const xAmzTargetGetBatchImportJobsSchema: EnumSchema<XAmzTargetGetBatchImportJobs> =
  s.enumOf<XAmzTargetGetBatchImportJobs>(XAmzTargetGetBatchImportJobs);
