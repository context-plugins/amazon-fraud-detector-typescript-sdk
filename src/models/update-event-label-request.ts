import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateEventLabelRequest = {
  /** The ID of the event associated with the label to update. */
  eventId: string;
  /** The event type of the event associated with the label to update. */
  eventTypeName: string;
  /** The new label to assign to the event. */
  assignedLabel: string;
  /**
   * The timestamp associated with the label. The timestamp must be specified using ISO 8601
   * standard in UTC.
   */
  labelTimestamp: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateEventLabelRequestSchema: Schema<UpdateEventLabelRequest> =
  s.object<UpdateEventLabelRequest>(
    {
      eventId: s.string(),
      eventTypeName: s.string(),
      assignedLabel: s.string(),
      labelTimestamp: s.string(),
    },
    { additionalProperties: s.json() },
  );
