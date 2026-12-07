import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetDetectorVersionRequest = {
  /** The detector ID. */
  detectorId: string;
  /** The detector version ID. */
  detectorVersionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDetectorVersionRequestSchema: Schema<GetDetectorVersionRequest> =
  s.object<GetDetectorVersionRequest>(
    {
      detectorId: s.string(),
      detectorVersionId: s.string(),
    },
    { additionalProperties: s.json() },
  );
