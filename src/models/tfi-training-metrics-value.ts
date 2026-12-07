import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tfiMetricDataPointSchema, type TfiMetricDataPoint } from "./tfi-metric-data-point.js";
import { tfiModelPerformanceSchema, type TfiModelPerformance } from "./tfi-model-performance.js";

export type TfiTrainingMetricsValue = {
  /** The model's performance metrics data points. */
  metricDataPoints?: TfiMetricDataPoint[];
  modelPerformance?: TfiModelPerformance;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tfiTrainingMetricsValueSchema: Schema<TfiTrainingMetricsValue> =
  s.object<TfiTrainingMetricsValue>(
    {
      metricDataPoints: s.optional(s.array(s.lazy(() => tfiMetricDataPointSchema))),
      modelPerformance: s.optional(s.lazy(() => tfiModelPerformanceSchema)),
    },
    { additionalProperties: s.json() },
  );
