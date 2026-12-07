import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modelVersionSchema, type ModelVersion } from "./model-version.js";
import { ruleExecutionModeSchema, type RuleExecutionMode } from "./rule-execution-mode.js";
import { ruleSchema, type Rule } from "./rule.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateDetectorVersionRequest = {
  /** The ID of the detector under which you want to create a new version. */
  detectorId: string;
  /** The description of the detector version. */
  description?: string;
  /** The Amazon Sagemaker model endpoints to include in the detector version. */
  externalModelEndpoints?: string[];
  /** The rules to include in the detector version. */
  rules: Rule[];
  /** The model versions to include in the detector version. */
  modelVersions?: ModelVersion[];
  /**
   * The rule execution mode for the rules included in the detector version. You can define and edit
   * the rule mode at the detector version level, when it is in draft status. If you specify
   * FIRST_MATCHED, Amazon Fraud Detector evaluates rules sequentially, first to last, stopping at
   * the first matched rule. Amazon Fraud dectector then provides the outcomes for that single rule.
   * If you specifiy ALL_MATCHED, Amazon Fraud Detector evaluates all rules and returns the outcomes
   * for all matched rules. The default behavior is FIRST_MATCHED.
   */
  ruleExecutionMode?: RuleExecutionMode;
  /** A collection of key and value pairs. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDetectorVersionRequestSchema: Schema<CreateDetectorVersionRequest> =
  s.object<CreateDetectorVersionRequest>(
    {
      detectorId: s.string(),
      description: s.optional(s.string()),
      externalModelEndpoints: s.optional(s.array(s.string())),
      rules: s.array(s.lazy(() => ruleSchema)),
      modelVersions: s.optional(s.array(s.lazy(() => modelVersionSchema))),
      ruleExecutionMode: s.optional(s.lazy(() => ruleExecutionModeSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  );
