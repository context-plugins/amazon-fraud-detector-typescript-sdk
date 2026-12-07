import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modelVersionSchema, type ModelVersion } from "./model-version.js";
import {
  ruleExecutionModeUpdateDetectorVersionRequestSchema,
  type RuleExecutionModeUpdateDetectorVersionRequest,
} from "./rule-execution-mode-update-detector-version-request.js";
import { ruleSchema, type Rule } from "./rule.js";

export type UpdateDetectorVersionRequest = {
  /** The parent detector ID for the detector version you want to update. */
  detectorId: string;
  /** The detector version ID. */
  detectorVersionId: string;
  /** The Amazon SageMaker model endpoints to include in the detector version. */
  externalModelEndpoints: string[];
  /** The rules to include in the detector version. */
  rules: Rule[];
  /** The detector version description. */
  description?: string;
  /** The model versions to include in the detector version. */
  modelVersions?: ModelVersion[];
  /**
   * The rule execution mode to add to the detector. If you specify FIRST_MATCHED, Amazon Fraud
   * Detector evaluates rules sequentially, first to last, stopping at the first matched rule.
   * Amazon Fraud dectector then provides the outcomes for that single rule. If you specifiy
   * ALL_MATCHED, Amazon Fraud Detector evaluates all rules and returns the outcomes for all matched
   * rules. You can define and edit the rule mode at the detector version level, when it is in draft
   * status. The default behavior is FIRST_MATCHED.
   */
  ruleExecutionMode?: RuleExecutionModeUpdateDetectorVersionRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDetectorVersionRequestSchema: Schema<UpdateDetectorVersionRequest> =
  s.object<UpdateDetectorVersionRequest>(
    {
      detectorId: s.string(),
      detectorVersionId: s.string(),
      externalModelEndpoints: s.array(s.string()),
      rules: s.array(s.lazy(() => ruleSchema)),
      description: s.optional(s.string()),
      modelVersions: s.optional(s.array(s.lazy(() => modelVersionSchema))),
      ruleExecutionMode: s.optional(s.lazy(() => ruleExecutionModeUpdateDetectorVersionRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
