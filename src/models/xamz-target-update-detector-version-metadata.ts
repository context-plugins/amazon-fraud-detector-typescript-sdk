import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateDetectorVersionMetadata = {
  AwsHawksNestServiceFacadeUpdateDetectorVersionMetadata:
    "AWSHawksNestServiceFacade.UpdateDetectorVersionMetadata",
} as const;
export type XAmzTargetUpdateDetectorVersionMetadata =
  | (typeof XAmzTargetUpdateDetectorVersionMetadata)[keyof typeof XAmzTargetUpdateDetectorVersionMetadata]
  | (string & {});

export const xAmzTargetUpdateDetectorVersionMetadataSchema: EnumSchema<XAmzTargetUpdateDetectorVersionMetadata> =
  s.enumOf<XAmzTargetUpdateDetectorVersionMetadata>(XAmzTargetUpdateDetectorVersionMetadata);
