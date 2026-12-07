import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aggregatedLogOddsMetricSchema, type AggregatedLogOddsMetric } from "./aggregated-log-odds-metric.js";

export type AggregatedVariablesImportanceMetrics = {
  /** List of variables' metrics. */
  logOddsMetrics?: AggregatedLogOddsMetric[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aggregatedVariablesImportanceMetricsSchema: Schema<AggregatedVariablesImportanceMetrics> =
  s.object<AggregatedVariablesImportanceMetrics>(
    {
      logOddsMetrics: s.optional(s.array(s.lazy(() => aggregatedLogOddsMetricSchema))),
    },
    { additionalProperties: s.json() },
  );
