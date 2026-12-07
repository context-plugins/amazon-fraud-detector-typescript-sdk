import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetDeleteEventsByEventTypeStatusRequest = {
  /** Name of event type for which to get the deletion status. */
  eventTypeName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDeleteEventsByEventTypeStatusRequestSchema: Schema<GetDeleteEventsByEventTypeStatusRequest> =
  s.object<GetDeleteEventsByEventTypeStatusRequest>(
    {
      eventTypeName: s.string(),
    },
    { additionalProperties: s.json() },
  );
