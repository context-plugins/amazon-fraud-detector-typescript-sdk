import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AtiMetricDataPoint = {
  /**
   * The challenge rate. This indicates the percentage of login events that the model recommends to
   * challenge such as one-time password, multi-factor authentication, and investigations.
   */
  cr?: number;
  /**
   * The anomaly discovery rate. This metric quantifies the percentage of anomalies that can be
   * detected by the model at the selected score threshold. A lower score threshold increases the
   * percentage of anomalies captured by the model, but would also require challenging a larger
   * percentage of login events, leading to a higher customer friction.
   */
  adr?: number;
  /**
   * The model's threshold that specifies an acceptable fraud capture rate. For example, a threshold
   * of 500 means any model score 500 or above is labeled as fraud.
   */
  threshold?: number;
  /**
   * The account takeover discovery rate. This metric quantifies the percentage of account
   * compromise events that can be detected by the model at the selected score threshold. This
   * metric is only available if 50 or more entities with at-least one labeled account takeover
   * event is present in the ingested dataset.
   */
  atodr?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const atiMetricDataPointSchema: Schema<AtiMetricDataPoint> = s.object<AtiMetricDataPoint>(
  {
    cr: s.optional(s.float64()),
    adr: s.optional(s.float64()),
    threshold: s.optional(s.float64()),
    atodr: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
