import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteEventRequest = {
  /** The ID of the event to delete. */
  eventId: string;
  /** The name of the event type. */
  eventTypeName: string;
  /**
   * Specifies whether or not to delete any predictions associated with the event. If set to True,
   */
  deleteAuditHistory?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteEventRequestSchema: Schema<DeleteEventRequest> = s.object<DeleteEventRequest>(
  {
    eventId: s.string(),
    eventTypeName: s.string(),
    deleteAuditHistory: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
