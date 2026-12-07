import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entitySchema, type Entity } from "./entity.js";

export type SendEventRequest = {
  /** The event ID to upload. */
  eventId: string;
  /** The event type name of the event. */
  eventTypeName: string;
  /**
   * The timestamp that defines when the event under evaluation occurred. The timestamp must be
   * specified using ISO 8601 standard in UTC.
   */
  eventTimestamp: string;
  /**
   * Names of the event type's variables you defined in Amazon Fraud Detector to represent data
   * elements and their corresponding values for the event you are sending for evaluation.
   */
  eventVariables: Record<string, string>;
  /** The label to associate with the event. Required if specifying labelTimestamp. */
  assignedLabel?: string;
  /** The timestamp associated with the label. Required if specifying assignedLabel. */
  labelTimestamp?: string;
  /** An array of entities. */
  entities: Entity[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sendEventRequestSchema: Schema<SendEventRequest> = s.object<SendEventRequest>(
  {
    eventId: s.string(),
    eventTypeName: s.string(),
    eventTimestamp: s.string(),
    eventVariables: s.record(s.string(), s.string()),
    assignedLabel: s.optional(s.string()),
    labelTimestamp: s.optional(s.string()),
    entities: s.array(s.lazy(() => entitySchema)),
  },
  { additionalProperties: s.json() },
);
