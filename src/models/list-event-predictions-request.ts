import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterConditionSchema, type FilterCondition } from "./filter-condition.js";
import { predictionTimeRangeSchema, type PredictionTimeRange } from "./prediction-time-range.js";

export type ListEventPredictionsRequest = {
  eventId?: FilterCondition;
  eventType?: FilterCondition;
  detectorId?: FilterCondition;
  detectorVersionId?: FilterCondition;
  predictionTimeRange?: PredictionTimeRange;
  /**
   * Identifies the next page of results to return. Use the token to make the call again to retrieve
   * the next page. Keep all other arguments unchanged. Each pagination token expires after 24
   * hours.
   */
  nextToken?: string;
  /** The maximum number of predictions to return for the request. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEventPredictionsRequestSchema: Schema<ListEventPredictionsRequest> =
  s.object<ListEventPredictionsRequest>(
    {
      eventId: s.optional(s.lazy(() => filterConditionSchema)),
      eventType: s.optional(s.lazy(() => filterConditionSchema)),
      detectorId: s.optional(s.lazy(() => filterConditionSchema)),
      detectorVersionId: s.optional(s.lazy(() => filterConditionSchema)),
      predictionTimeRange: s.optional(s.lazy(() => predictionTimeRangeSchema)),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
