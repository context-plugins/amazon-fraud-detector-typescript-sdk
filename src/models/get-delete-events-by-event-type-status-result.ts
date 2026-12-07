import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventsDeletionStatusSchema, type EventsDeletionStatus } from "./events-deletion-status.js";

export type GetDeleteEventsByEventTypeStatusResult = {
  /** The event type name. */
  eventTypeName?: string;
  /** The deletion status. */
  eventsDeletionStatus?: EventsDeletionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDeleteEventsByEventTypeStatusResultSchema: Schema<GetDeleteEventsByEventTypeStatusResult> =
  s.object<GetDeleteEventsByEventTypeStatusResult>(
    {
      eventTypeName: s.optional(s.string()),
      eventsDeletionStatus: s.optional(s.lazy(() => eventsDeletionStatusSchema)),
    },
    { additionalProperties: s.json() },
  );
