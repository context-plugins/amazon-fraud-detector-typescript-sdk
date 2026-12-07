import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetEventRequest = {
  /** The ID of the event to retrieve. */
  eventId: string;
  /** The event type of the event to retrieve. */
  eventTypeName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEventRequestSchema: Schema<GetEventRequest> = s.object<GetEventRequest>(
  {
    eventId: s.string(),
    eventTypeName: s.string(),
  },
  { additionalProperties: s.json() },
);
