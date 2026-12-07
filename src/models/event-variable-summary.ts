import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EventVariableSummary = {
  /** The event variable name. */
  name?: string;
  /** The value of the event variable. */
  value?: string;
  /** The event variable source. */
  source?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventVariableSummarySchema: Schema<EventVariableSummary> = s.object<EventVariableSummary>(
  {
    name: s.optional(s.string()),
    value: s.optional(s.string()),
    source: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
