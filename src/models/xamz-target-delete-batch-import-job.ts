import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteBatchImportJob = {
  AwsHawksNestServiceFacadeDeleteBatchImportJob: "AWSHawksNestServiceFacade.DeleteBatchImportJob",
} as const;
export type XAmzTargetDeleteBatchImportJob =
  | (typeof XAmzTargetDeleteBatchImportJob)[keyof typeof XAmzTargetDeleteBatchImportJob]
  | (string & {});

export const xAmzTargetDeleteBatchImportJobSchema: EnumSchema<XAmzTargetDeleteBatchImportJob> =
  s.enumOf<XAmzTargetDeleteBatchImportJob>(XAmzTargetDeleteBatchImportJob);
