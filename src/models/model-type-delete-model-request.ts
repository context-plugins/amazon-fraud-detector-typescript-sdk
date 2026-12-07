import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The model type of the model to delete. */
export const ModelTypeDeleteModelRequest = {
  OnlineFraudInsights: "ONLINE_FRAUD_INSIGHTS",
  TransactionFraudInsights: "TRANSACTION_FRAUD_INSIGHTS",
  AccountTakeoverInsights: "ACCOUNT_TAKEOVER_INSIGHTS",
} as const;
export type ModelTypeDeleteModelRequest =
  | (typeof ModelTypeDeleteModelRequest)[keyof typeof ModelTypeDeleteModelRequest]
  | (string & {});

export const modelTypeDeleteModelRequestSchema: EnumSchema<ModelTypeDeleteModelRequest> =
  s.enumOf<ModelTypeDeleteModelRequest>(ModelTypeDeleteModelRequest);
