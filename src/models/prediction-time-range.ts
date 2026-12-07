import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PredictionTimeRange = {
  /** The start time of the time period for when the predictions were generated. */
  startTime: string;
  /** The end time of the time period for when the predictions were generated. */
  endTime: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const predictionTimeRangeSchema: Schema<PredictionTimeRange> = s.object<PredictionTimeRange>(
  {
    startTime: s.string(),
    endTime: s.string(),
  },
  { additionalProperties: s.json() },
);
