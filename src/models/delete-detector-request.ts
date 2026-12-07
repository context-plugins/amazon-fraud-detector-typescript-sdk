import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteDetectorRequest = {
  /** The ID of the detector to delete. */
  detectorId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDetectorRequestSchema: Schema<DeleteDetectorRequest> = s.object<DeleteDetectorRequest>(
  {
    detectorId: s.string(),
  },
  { additionalProperties: s.json() },
);
