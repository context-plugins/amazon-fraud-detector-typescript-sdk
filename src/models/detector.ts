import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Detector = {
  /** The detector ID. */
  detectorId?: string;
  /** The detector description. */
  description?: string;
  /** The name of the event type. */
  eventTypeName?: string;
  /** Timestamp of when the detector was last updated. */
  lastUpdatedTime?: string;
  /** Timestamp of when the detector was created. */
  createdTime?: string;
  /** The detector ARN. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectorSchema: Schema<Detector> = s.object<Detector>(
  {
    detectorId: s.optional(s.string()),
    description: s.optional(s.string()),
    eventTypeName: s.optional(s.string()),
    lastUpdatedTime: s.optional(s.string()),
    createdTime: s.optional(s.string()),
    arn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
