import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OfiMetricDataPoint = {
  /**
   * The false positive rate. This is the percentage of total legitimate events that are incorrectly
   * predicted as fraud.
   */
  fpr?: number;
  /**
   * The percentage of fraud events correctly predicted as fraudulent as compared to all events
   * predicted as fraudulent.
   */
  precision?: number;
  /**
   * The true positive rate. This is the percentage of total fraud the model detects. Also known as
   * capture rate.
   */
  tpr?: number;
  /**
   * The model threshold that specifies an acceptable fraud capture rate. For example, a threshold
   * of 500 means any model score 500 or above is labeled as fraud.
   */
  threshold?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ofiMetricDataPointSchema: Schema<OfiMetricDataPoint> = s.object<OfiMetricDataPoint>(
  {
    fpr: s.optional(s.float64()),
    precision: s.optional(s.float64()),
    tpr: s.optional(s.float64()),
    threshold: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
