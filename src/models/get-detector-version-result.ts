import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modelVersionSchema, type ModelVersion } from "./model-version.js";
import {
  ruleExecutionModeGetDetectorVersionResultSchema,
  type RuleExecutionModeGetDetectorVersionResult,
} from "./rule-execution-mode-get-detector-version-result.js";
import { ruleSchema, type Rule } from "./rule.js";
import {
  statusAmazonFraudDetectorDetectorVersionApiSchema,
  type StatusAmazonFraudDetectorDetectorVersionApi,
} from "./status-amazon-fraud-detector-detector-version-api.js";

export type GetDetectorVersionResult = {
  /** The detector ID. */
  detectorId?: string;
  /** The detector version ID. */
  detectorVersionId?: string;
  /** The detector version description. */
  description?: string;
  /** The Amazon SageMaker model endpoints included in the detector version. */
  externalModelEndpoints?: string[];
  /** The model versions included in the detector version. */
  modelVersions?: ModelVersion[];
  /** The rules included in the detector version. */
  rules?: Rule[];
  /** The status of the detector version. */
  status?: StatusAmazonFraudDetectorDetectorVersionApi;
  /** The timestamp when the detector version was last updated. */
  lastUpdatedTime?: string;
  /** The timestamp when the detector version was created. */
  createdTime?: string;
  /**
   * The execution mode of the rule in the dectector FIRST_MATCHED indicates that Amazon Fraud
   * Detector evaluates rules sequentially, first to last, stopping at the first matched rule.
   * Amazon Fraud dectector then provides the outcomes for that single rule. ALL_MATCHED indicates
   * that Amazon Fraud Detector evaluates all rules and returns the outcomes for all matched rules.
   * You can define and edit the rule mode at the detector version level, when it is in draft
   * status.
   */
  ruleExecutionMode?: RuleExecutionModeGetDetectorVersionResult;
  /** The detector version ARN. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDetectorVersionResultSchema: Schema<GetDetectorVersionResult> =
  s.object<GetDetectorVersionResult>(
    {
      detectorId: s.optional(s.string()),
      detectorVersionId: s.optional(s.string()),
      description: s.optional(s.string()),
      externalModelEndpoints: s.optional(s.array(s.string())),
      modelVersions: s.optional(s.array(s.lazy(() => modelVersionSchema))),
      rules: s.optional(s.array(s.lazy(() => ruleSchema))),
      status: s.optional(s.lazy(() => statusAmazonFraudDetectorDetectorVersionApiSchema)),
      lastUpdatedTime: s.optional(s.string()),
      createdTime: s.optional(s.string()),
      ruleExecutionMode: s.optional(s.lazy(() => ruleExecutionModeGetDetectorVersionResultSchema)),
      arn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
