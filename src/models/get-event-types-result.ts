import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventTypeSchema, type EventType } from "./event-type.js";

export type GetEventTypesResult = {
  /** An array of event types. */
  eventTypes?: EventType[];
  /** The next page token. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEventTypesResultSchema: Schema<GetEventTypesResult> = s.object<GetEventTypesResult>(
  {
    eventTypes: s.optional(s.array(s.lazy(() => eventTypeSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
