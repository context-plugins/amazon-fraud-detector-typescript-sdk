import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies if ingestion is enabled or disabled. */
export const EventIngestionPutEventTypeRequest = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type EventIngestionPutEventTypeRequest =
  | (typeof EventIngestionPutEventTypeRequest)[keyof typeof EventIngestionPutEventTypeRequest]
  | (string & {});

export const eventIngestionPutEventTypeRequestSchema: EnumSchema<EventIngestionPutEventTypeRequest> =
  s.enumOf<EventIngestionPutEventTypeRequest>(EventIngestionPutEventTypeRequest);
