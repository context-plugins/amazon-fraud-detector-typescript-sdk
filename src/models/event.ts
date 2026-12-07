import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entitySchema, type Entity } from "./entity.js";

export type Event = {
  /** The event ID. */
  eventId?: string;
  /** The event type. */
  eventTypeName?: string;
  /**
   * The timestamp that defines when the event under evaluation occurred. The timestamp must be
   * specified using ISO 8601 standard in UTC.
   */
  eventTimestamp?: string;
  /**
   * Names of the event type's variables you defined in Amazon Fraud Detector to represent data
   * elements and their corresponding values for the event you are sending for evaluation.
   */
  eventVariables?: Record<string, string>;
  /** The label associated with the event. */
  currentLabel?: string;
  /**
   * The timestamp associated with the label to update. The timestamp must be specified using ISO
   * 8601 standard in UTC.
   */
  labelTimestamp?: string;
  /** The event entities. */
  entities?: Entity[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventSchema: Schema<Event> = s.object<Event>(
  {
    eventId: s.optional(s.string()),
    eventTypeName: s.optional(s.string()),
    eventTimestamp: s.optional(s.string()),
    eventVariables: s.optional(s.record(s.string(), s.string())),
    currentLabel: s.optional(s.string()),
    labelTimestamp: s.optional(s.string()),
    entities: s.optional(s.array(s.lazy(() => entitySchema))),
  },
  { additionalProperties: s.json() },
);
