import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The model type. */
export const ModelType = {
  OnlineFraudInsights: "ONLINE_FRAUD_INSIGHTS",
  TransactionFraudInsights: "TRANSACTION_FRAUD_INSIGHTS",
  AccountTakeoverInsights: "ACCOUNT_TAKEOVER_INSIGHTS",
} as const;
export type ModelType = (typeof ModelType)[keyof typeof ModelType] | (string & {});

export const modelTypeSchema: EnumSchema<ModelType> = s.enumOf<ModelType>(ModelType);
