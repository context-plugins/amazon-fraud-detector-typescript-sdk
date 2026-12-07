import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventSchema, type Event } from "./event.js";

export type GetEventResult = {
  event?: Event;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEventResultSchema: Schema<GetEventResult> = s.object<GetEventResult>(
  {
    event: s.optional(s.lazy(() => eventSchema)),
  },
  { additionalProperties: s.json() },
);
