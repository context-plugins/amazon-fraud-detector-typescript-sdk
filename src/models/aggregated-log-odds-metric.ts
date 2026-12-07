import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AggregatedLogOddsMetric = {
  /** The names of all the variables. */
  variableNames: string[];
  /** The relative importance of the variables in the list to the other event variable. */
  aggregatedVariablesImportance: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aggregatedLogOddsMetricSchema: Schema<AggregatedLogOddsMetric> =
  s.object<AggregatedLogOddsMetric>(
    {
      variableNames: s.array(s.string()),
      aggregatedVariablesImportance: s.float64(),
    },
    { additionalProperties: s.json() },
  );
