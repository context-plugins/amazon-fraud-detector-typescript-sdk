import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Amazon Fraud Detector status for the external model endpoint */
export const ModelEndpointStatus = {
  Associated: "ASSOCIATED",
  Dissociated: "DISSOCIATED",
} as const;
export type ModelEndpointStatus =
  | (typeof ModelEndpointStatus)[keyof typeof ModelEndpointStatus]
  | (string & {});

export const modelEndpointStatusSchema: EnumSchema<ModelEndpointStatus> =
  s.enumOf<ModelEndpointStatus>(ModelEndpointStatus);
