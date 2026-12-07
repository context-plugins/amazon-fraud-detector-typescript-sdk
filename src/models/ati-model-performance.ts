import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AtiModelPerformance = {
  /**
   * The anomaly separation index (ASI) score. This metric summarizes the overall ability of the
   * model to separate anomalous activities from the normal behavior. Depending on the business, a
   * large fraction of these anomalous activities can be malicious and correspond to the account
   * takeover attacks. A model with no separability power will have the lowest possible ASI score of
   * 0.5, whereas the a model with a high separability power will have the highest possible ASI
   * score of 1.0
   */
  asi?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const atiModelPerformanceSchema: Schema<AtiModelPerformance> = s.object<AtiModelPerformance>(
  {
    asi: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
