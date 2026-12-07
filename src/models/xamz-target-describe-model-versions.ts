import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeModelVersions = {
  AwsHawksNestServiceFacadeDescribeModelVersions: "AWSHawksNestServiceFacade.DescribeModelVersions",
} as const;
export type XAmzTargetDescribeModelVersions =
  | (typeof XAmzTargetDescribeModelVersions)[keyof typeof XAmzTargetDescribeModelVersions]
  | (string & {});

export const xAmzTargetDescribeModelVersionsSchema: EnumSchema<XAmzTargetDescribeModelVersions> =
  s.enumOf<XAmzTargetDescribeModelVersions>(XAmzTargetDescribeModelVersions);
