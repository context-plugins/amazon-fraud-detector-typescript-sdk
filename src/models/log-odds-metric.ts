import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LogOddsMetric = {
  /** The name of the variable. */
  variableName: string;
  /** The type of variable. */
  variableType: string;
  /**
   * The relative importance of the variable. For more information, see Model variable importance.
   */
  variableImportance: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const logOddsMetricSchema: Schema<LogOddsMetric> = s.object<LogOddsMetric>(
  {
    variableName: s.string(),
    variableType: s.string(),
    variableImportance: s.float64(),
  },
  { additionalProperties: s.json() },
);
