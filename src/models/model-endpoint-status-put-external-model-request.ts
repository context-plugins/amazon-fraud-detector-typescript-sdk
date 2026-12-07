import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The model endpoint’s status in Amazon Fraud Detector. */
export const ModelEndpointStatusPutExternalModelRequest = {
  Associated: "ASSOCIATED",
  Dissociated: "DISSOCIATED",
} as const;
export type ModelEndpointStatusPutExternalModelRequest =
  | (typeof ModelEndpointStatusPutExternalModelRequest)[keyof typeof ModelEndpointStatusPutExternalModelRequest]
  | (string & {});

export const modelEndpointStatusPutExternalModelRequestSchema: EnumSchema<ModelEndpointStatusPutExternalModelRequest> =
  s.enumOf<ModelEndpointStatusPutExternalModelRequest>(ModelEndpointStatusPutExternalModelRequest);
