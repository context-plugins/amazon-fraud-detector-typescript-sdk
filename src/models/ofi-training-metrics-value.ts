import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ofiMetricDataPointSchema, type OfiMetricDataPoint } from "./ofi-metric-data-point.js";
import { ofiModelPerformanceSchema, type OfiModelPerformance } from "./ofi-model-performance.js";

export type OfiTrainingMetricsValue = {
  /** The model's performance metrics data points. */
  metricDataPoints?: OfiMetricDataPoint[];
  modelPerformance?: OfiModelPerformance;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ofiTrainingMetricsValueSchema: Schema<OfiTrainingMetricsValue> =
  s.object<OfiTrainingMetricsValue>(
    {
      metricDataPoints: s.optional(s.array(s.lazy(() => ofiMetricDataPointSchema))),
      modelPerformance: s.optional(s.lazy(() => ofiModelPerformanceSchema)),
    },
    { additionalProperties: s.json() },
  );
