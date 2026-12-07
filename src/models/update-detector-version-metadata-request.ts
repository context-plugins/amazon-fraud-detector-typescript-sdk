import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateDetectorVersionMetadataRequest = {
  /** The detector ID. */
  detectorId: string;
  /** The detector version ID. */
  detectorVersionId: string;
  /** The description. */
  description: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDetectorVersionMetadataRequestSchema: Schema<UpdateDetectorVersionMetadataRequest> =
  s.object<UpdateDetectorVersionMetadataRequest>(
    {
      detectorId: s.string(),
      detectorVersionId: s.string(),
      description: s.string(),
    },
    { additionalProperties: s.json() },
  );
