import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteEventsByEventTypeResult = {
  /** Name of event type for which to delete the events. */
  eventTypeName?: string;
  /** The status of the delete request. */
  eventsDeletionStatus?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteEventsByEventTypeResultSchema: Schema<DeleteEventsByEventTypeResult> =
  s.object<DeleteEventsByEventTypeResult>(
    {
      eventTypeName: s.optional(s.string()),
      eventsDeletionStatus: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
