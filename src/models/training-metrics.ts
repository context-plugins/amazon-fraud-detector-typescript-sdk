import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricDataPointSchema, type MetricDataPoint } from "./metric-data-point.js";

export type TrainingMetrics = {
  /**
   * The area under the curve. This summarizes true positive rate (TPR) and false positive rate
   * (FPR) across all possible model score thresholds. A model with no predictive power has an AUC
   * of 0.5, whereas a perfect model has a score of 1.0.
   */
  auc?: number;
  /** The data points details. */
  metricDataPoints?: MetricDataPoint[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trainingMetricsSchema: Schema<TrainingMetrics> = s.object<TrainingMetrics>(
  {
    auc: s.optional(s.float64()),
    metricDataPoints: s.optional(s.array(s.lazy(() => metricDataPointSchema))),
  },
  { additionalProperties: s.json() },
);
