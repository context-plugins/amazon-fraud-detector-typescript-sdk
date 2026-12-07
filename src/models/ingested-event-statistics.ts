import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IngestedEventStatistics = {
  /** The number of stored events. */
  numberOfEvents?: number;
  /** The total size of the stored events. */
  eventDataSizeInBytes?: number;
  /** The oldest stored event. */
  leastRecentEvent?: string;
  /** The newest stored event. */
  mostRecentEvent?: string;
  /** Timestamp of when the stored event was last updated. */
  lastUpdatedTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ingestedEventStatisticsSchema: Schema<IngestedEventStatistics> =
  s.object<IngestedEventStatistics>(
    {
      numberOfEvents: s.optional(s.int()),
      eventDataSizeInBytes: s.optional(s.int()),
      leastRecentEvent: s.optional(s.string()),
      mostRecentEvent: s.optional(s.string()),
      lastUpdatedTime: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
