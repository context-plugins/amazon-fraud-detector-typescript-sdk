import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The execution mode of the rule in the dectector FIRST_MATCHED indicates that Amazon Fraud
 * Detector evaluates rules sequentially, first to last, stopping at the first matched rule. Amazon
 * Fraud dectector then provides the outcomes for that single rule. ALL_MATCHED indicates that
 * Amazon Fraud Detector evaluates all rules and returns the outcomes for all matched rules. You can
 * define and edit the rule mode at the detector version level, when it is in draft status.
 */
export const RuleExecutionModeGetDetectorVersionResult = {
  AllMatched: "ALL_MATCHED",
  FirstMatched: "FIRST_MATCHED",
} as const;
export type RuleExecutionModeGetDetectorVersionResult =
  | (typeof RuleExecutionModeGetDetectorVersionResult)[keyof typeof RuleExecutionModeGetDetectorVersionResult]
  | (string & {});

export const ruleExecutionModeGetDetectorVersionResultSchema: EnumSchema<RuleExecutionModeGetDetectorVersionResult> =
  s.enumOf<RuleExecutionModeGetDetectorVersionResult>(RuleExecutionModeGetDetectorVersionResult);
