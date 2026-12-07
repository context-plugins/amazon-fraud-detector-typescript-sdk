import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteEventsByEventTypeRequest = {
  /** The name of the event type. */
  eventTypeName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteEventsByEventTypeRequestSchema: Schema<DeleteEventsByEventTypeRequest> =
  s.object<DeleteEventsByEventTypeRequest>(
    {
      eventTypeName: s.string(),
    },
    { additionalProperties: s.json() },
  );
