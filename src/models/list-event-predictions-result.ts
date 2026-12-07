import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventPredictionSummarySchema, type EventPredictionSummary } from "./event-prediction-summary.js";

export type ListEventPredictionsResult = {
  /** The summary of the past predictions. */
  eventPredictionSummaries?: EventPredictionSummary[];
  /**
   * Identifies the next page of results to return. Use the token to make the call again to retrieve
   * the next page. Keep all other arguments unchanged. Each pagination token expires after 24
   * hours.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEventPredictionsResultSchema: Schema<ListEventPredictionsResult> =
  s.object<ListEventPredictionsResult>(
    {
      eventPredictionSummaries: s.optional(s.array(s.lazy(() => eventPredictionSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
