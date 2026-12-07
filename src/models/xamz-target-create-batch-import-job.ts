import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateBatchImportJob = {
  AwsHawksNestServiceFacadeCreateBatchImportJob: "AWSHawksNestServiceFacade.CreateBatchImportJob",
} as const;
export type XAmzTargetCreateBatchImportJob =
  | (typeof XAmzTargetCreateBatchImportJob)[keyof typeof XAmzTargetCreateBatchImportJob]
  | (string & {});

export const xAmzTargetCreateBatchImportJobSchema: EnumSchema<XAmzTargetCreateBatchImportJob> =
  s.enumOf<XAmzTargetCreateBatchImportJob>(XAmzTargetCreateBatchImportJob);
