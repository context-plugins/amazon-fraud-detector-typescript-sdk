import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetEventPredictionMetadataRequest = {
  /** The event ID. */
  eventId: string;
  /** The event type associated with the detector specified for the prediction. */
  eventTypeName: string;
  /** The detector ID. */
  detectorId: string;
  /** The detector version ID. */
  detectorVersionId: string;
  /**
   * The timestamp that defines when the prediction was generated. The timestamp must be specified
   * using ISO 8601 standard in UTC. We recommend calling ListEventPredictions first, and using the
   * predictionTimestamp value in the response to provide an accurate prediction timestamp value.
   */
  predictionTimestamp: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEventPredictionMetadataRequestSchema: Schema<GetEventPredictionMetadataRequest> =
  s.object<GetEventPredictionMetadataRequest>(
    {
      eventId: s.string(),
      eventTypeName: s.string(),
      detectorId: s.string(),
      detectorVersionId: s.string(),
      predictionTimestamp: s.string(),
    },
    { additionalProperties: s.json() },
  );
