import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { atiMetricDataPointSchema, type AtiMetricDataPoint } from "./ati-metric-data-point.js";
import { atiModelPerformanceSchema, type AtiModelPerformance } from "./ati-model-performance.js";

export type AtiTrainingMetricsValue = {
  /** The model's performance metrics data points. */
  metricDataPoints?: AtiMetricDataPoint[];
  modelPerformance?: AtiModelPerformance;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const atiTrainingMetricsValueSchema: Schema<AtiTrainingMetricsValue> =
  s.object<AtiTrainingMetricsValue>(
    {
      metricDataPoints: s.optional(s.array(s.lazy(() => atiMetricDataPointSchema))),
      modelPerformance: s.optional(s.lazy(() => atiModelPerformanceSchema)),
    },
    { additionalProperties: s.json() },
  );
