import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteDetectorVersionRequest = {
  /** The ID of the parent detector for the detector version to delete. */
  detectorId: string;
  /** The ID of the detector version to delete. */
  detectorVersionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDetectorVersionRequestSchema: Schema<DeleteDetectorVersionRequest> =
  s.object<DeleteDetectorVersionRequest>(
    {
      detectorId: s.string(),
      detectorVersionId: s.string(),
    },
    { additionalProperties: s.json() },
  );
