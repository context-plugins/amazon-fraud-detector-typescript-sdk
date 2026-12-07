import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The execution mode of the rule used for evaluating variable values. */
export const RuleExecutionModeAmazonFraudDetectorOperationsApi = {
  AllMatched: "ALL_MATCHED",
  FirstMatched: "FIRST_MATCHED",
} as const;
export type RuleExecutionModeAmazonFraudDetectorOperationsApi =
  | (typeof RuleExecutionModeAmazonFraudDetectorOperationsApi)[keyof typeof RuleExecutionModeAmazonFraudDetectorOperationsApi]
  | (string & {});

export const ruleExecutionModeAmazonFraudDetectorOperationsApiSchema: EnumSchema<RuleExecutionModeAmazonFraudDetectorOperationsApi> =
  s.enumOf<RuleExecutionModeAmazonFraudDetectorOperationsApi>(
    RuleExecutionModeAmazonFraudDetectorOperationsApi,
  );
