import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EventPredictionSummary = {
  /** The event ID. */
  eventId?: string;
  /** The event type. */
  eventTypeName?: string;
  /** The timestamp of the event. */
  eventTimestamp?: string;
  /** The timestamp when the prediction was generated. */
  predictionTimestamp?: string;
  /** The detector ID. */
  detectorId?: string;
  /** The detector version ID. */
  detectorVersionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventPredictionSummarySchema: Schema<EventPredictionSummary> = s.object<EventPredictionSummary>(
  {
    eventId: s.optional(s.string()),
    eventTypeName: s.optional(s.string()),
    eventTimestamp: s.optional(s.string()),
    predictionTimestamp: s.optional(s.string()),
    detectorId: s.optional(s.string()),
    detectorVersionId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
