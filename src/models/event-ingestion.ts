import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If Enabled, Amazon Fraud Detector stores event data when you generate a prediction and uses that
 * data to update calculated variables in near real-time. Amazon Fraud Detector uses this data,
 * known as INGESTED_EVENTS, to train your model and improve fraud predictions.
 */
export const EventIngestion = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type EventIngestion = (typeof EventIngestion)[keyof typeof EventIngestion] | (string & {});

export const eventIngestionSchema: EnumSchema<EventIngestion> = s.enumOf<EventIngestion>(EventIngestion);
