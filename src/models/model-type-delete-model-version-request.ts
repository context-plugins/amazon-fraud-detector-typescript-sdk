import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The model type of the model version to delete. */
export const ModelTypeDeleteModelVersionRequest = {
  OnlineFraudInsights: "ONLINE_FRAUD_INSIGHTS",
  TransactionFraudInsights: "TRANSACTION_FRAUD_INSIGHTS",
  AccountTakeoverInsights: "ACCOUNT_TAKEOVER_INSIGHTS",
} as const;
export type ModelTypeDeleteModelVersionRequest =
  | (typeof ModelTypeDeleteModelVersionRequest)[keyof typeof ModelTypeDeleteModelVersionRequest]
  | (string & {});

export const modelTypeDeleteModelVersionRequestSchema: EnumSchema<ModelTypeDeleteModelVersionRequest> =
  s.enumOf<ModelTypeDeleteModelVersionRequest>(ModelTypeDeleteModelVersionRequest);
