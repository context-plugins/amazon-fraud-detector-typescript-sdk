import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evaluatedExternalModelSchema, type EvaluatedExternalModel } from "./evaluated-external-model.js";
import { evaluatedModelVersionSchema, type EvaluatedModelVersion } from "./evaluated-model-version.js";
import { evaluatedRuleSchema, type EvaluatedRule } from "./evaluated-rule.js";
import { eventVariableSummarySchema, type EventVariableSummary } from "./event-variable-summary.js";
import {
  ruleExecutionModeAmazonFraudDetectorOperationsApiSchema,
  type RuleExecutionModeAmazonFraudDetectorOperationsApi,
} from "./rule-execution-mode-amazon-fraud-detector-operations-api.js";

export type GetEventPredictionMetadataResult = {
  /** The event ID. */
  eventId?: string;
  /** The event type associated with the detector specified for this prediction. */
  eventTypeName?: string;
  /** The entity ID. */
  entityId?: string;
  /** The entity type. */
  entityType?: string;
  /** The timestamp for when the prediction was generated for the associated event ID. */
  eventTimestamp?: string;
  /** The detector ID. */
  detectorId?: string;
  /** The detector version ID. */
  detectorVersionId?: string;
  /** The status of the detector version. */
  detectorVersionStatus?: string;
  /** A list of event variables that influenced the prediction scores. */
  eventVariables?: EventVariableSummary[];
  /**
   * List of rules associated with the detector version that were used for evaluating variable
   * values.
   */
  rules?: EvaluatedRule[];
  /** The execution mode of the rule used for evaluating variable values. */
  ruleExecutionMode?: RuleExecutionModeAmazonFraudDetectorOperationsApi;
  /** The outcomes of the matched rule, based on the rule execution mode. */
  outcomes?: string[];
  /** Model versions that were evaluated for generating predictions. */
  evaluatedModelVersions?: EvaluatedModelVersion[];
  /** External (Amazon SageMaker) models that were evaluated for generating predictions. */
  evaluatedExternalModels?: EvaluatedExternalModel[];
  /** The timestamp that defines when the prediction was generated. */
  predictionTimestamp?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEventPredictionMetadataResultSchema: Schema<GetEventPredictionMetadataResult> =
  s.object<GetEventPredictionMetadataResult>(
    {
      eventId: s.optional(s.string()),
      eventTypeName: s.optional(s.string()),
      entityId: s.optional(s.string()),
      entityType: s.optional(s.string()),
      eventTimestamp: s.optional(s.string()),
      detectorId: s.optional(s.string()),
      detectorVersionId: s.optional(s.string()),
      detectorVersionStatus: s.optional(s.string()),
      eventVariables: s.optional(s.array(s.lazy(() => eventVariableSummarySchema))),
      rules: s.optional(s.array(s.lazy(() => evaluatedRuleSchema))),
      ruleExecutionMode: s.optional(s.lazy(() => ruleExecutionModeAmazonFraudDetectorOperationsApiSchema)),
      outcomes: s.optional(s.array(s.string())),
      evaluatedModelVersions: s.optional(s.array(s.lazy(() => evaluatedModelVersionSchema))),
      evaluatedExternalModels: s.optional(s.array(s.lazy(() => evaluatedExternalModelSchema))),
      predictionTimestamp: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
