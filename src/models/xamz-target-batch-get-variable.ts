import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetBatchGetVariable = {
  AwsHawksNestServiceFacadeBatchGetVariable: "AWSHawksNestServiceFacade.BatchGetVariable",
} as const;
export type XAmzTargetBatchGetVariable =
  | (typeof XAmzTargetBatchGetVariable)[keyof typeof XAmzTargetBatchGetVariable]
  | (string & {});

export const xAmzTargetBatchGetVariableSchema: EnumSchema<XAmzTargetBatchGetVariable> =
  s.enumOf<XAmzTargetBatchGetVariable>(XAmzTargetBatchGetVariable);
