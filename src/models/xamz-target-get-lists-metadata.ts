import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetListsMetadata = {
  AwsHawksNestServiceFacadeGetListsMetadata: "AWSHawksNestServiceFacade.GetListsMetadata",
} as const;
export type XAmzTargetGetListsMetadata =
  | (typeof XAmzTargetGetListsMetadata)[keyof typeof XAmzTargetGetListsMetadata]
  | (string & {});

export const xAmzTargetGetListsMetadataSchema: EnumSchema<XAmzTargetGetListsMetadata> =
  s.enumOf<XAmzTargetGetListsMetadata>(XAmzTargetGetListsMetadata);
