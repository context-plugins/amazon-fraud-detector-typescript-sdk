import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ingestedEventsTimeWindowSchema,
  type IngestedEventsTimeWindow,
} from "./ingested-events-time-window.js";

export type IngestedEventsDetail = {
  ingestedEventsTimeWindow: IngestedEventsTimeWindow;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ingestedEventsDetailSchema: Schema<IngestedEventsDetail> = s.object<IngestedEventsDetail>(
  {
    ingestedEventsTimeWindow: ingestedEventsTimeWindowSchema,
  },
  { additionalProperties: s.json() },
);
