import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventIngestionSchema, type EventIngestion } from "./event-ingestion.js";
import { eventOrchestrationSchema, type EventOrchestration } from "./event-orchestration.js";
import { ingestedEventStatisticsSchema, type IngestedEventStatistics } from "./ingested-event-statistics.js";

export type EventType = {
  /** The event type name. */
  name?: string;
  /** The event type description. */
  description?: string;
  /** The event type event variables. */
  eventVariables?: string[];
  /** The event type labels. */
  labels?: string[];
  /** The event type entity types. */
  entityTypes?: string[];
  /**
   * If Enabled, Amazon Fraud Detector stores event data when you generate a prediction and uses
   * that data to update calculated variables in near real-time. Amazon Fraud Detector uses this
   * data, known as INGESTED_EVENTS, to train your model and improve fraud predictions.
   */
  eventIngestion?: EventIngestion;
  ingestedEventStatistics?: IngestedEventStatistics;
  /** Timestamp of when the event type was last updated. */
  lastUpdatedTime?: string;
  /** Timestamp of when the event type was created. */
  createdTime?: string;
  /** The entity type ARN. */
  arn?: string;
  eventOrchestration?: EventOrchestration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventTypeSchema: Schema<EventType> = s.object<EventType>(
  {
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    eventVariables: s.optional(s.array(s.string())),
    labels: s.optional(s.array(s.string())),
    entityTypes: s.optional(s.array(s.string())),
    eventIngestion: s.optional(s.lazy(() => eventIngestionSchema)),
    ingestedEventStatistics: s.optional(s.lazy(() => ingestedEventStatisticsSchema)),
    lastUpdatedTime: s.optional(s.string()),
    createdTime: s.optional(s.string()),
    arn: s.optional(s.string()),
    eventOrchestration: s.optional(s.lazy(() => eventOrchestrationSchema)),
  },
  { additionalProperties: s.json() },
);
