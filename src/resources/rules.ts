import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonFraudDetectorRulesApiSchema,
  type XAmzTargetAmazonFraudDetectorRulesApi,
} from "../models/xamz-target-amazon-fraud-detector-rules-api.js";
import { xAmzTargetDeleteRuleSchema, type XAmzTargetDeleteRule } from "../models/xamz-target-delete-rule.js";
import { xAmzTargetGetRulesSchema, type XAmzTargetGetRules } from "../models/xamz-target-get-rules.js";
import type { Servers } from "../servers.js";

export class Rules {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Rule
   *
   * @remarks
   * Creates a rule for use with the specified detector.
   *
   * @returns Success
   *
   * @throws {@link Rules.CreateRuleError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createRule(
    request: Rules.CreateRuleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Rules.CreateRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateRule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonFraudDetectorRulesApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Rules.CreateRuleError,
      },
      options,
    );
  }

  /**
   * Delete Rule
   *
   * @remarks
   * Deletes the rule. You cannot delete a rule if it is used by an ACTIVE or INACTIVE detector
   * version. When you delete a rule, Amazon Fraud Detector permanently deletes that rule and the
   * data is no longer stored in Amazon Fraud Detector.
   *
   * @returns Success
   *
   * @throws {@link Rules.DeleteRuleError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteRule(
    request: Rules.DeleteRuleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Rules.DeleteRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteRule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteRuleSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Rules.DeleteRuleError,
      },
      options,
    );
  }

  /**
   * Get Rules
   *
   * @remarks
   * Get all rules for a detector (paginated) if ruleId and ruleVersion are not specified. Gets all
   * rules for the detector and the ruleId if present (paginated). Gets a specific rule if both the
   * ruleId and the ruleVersion are specified. This is a paginated API. Providing null maxResults
   * results in retrieving maximum of 100 records per page. If you provide maxResults the value must
   * be between 50 and 100. To get the next page result, a provide a pagination token from
   * GetRulesResult as part of your request. Null pagination token fetches the records from the
   * beginning.
   *
   * @returns Success
   *
   * @throws {@link Rules.GetRulesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getRules(
    request: Rules.GetRulesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Rules.GetRulesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetRules"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetRulesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Rules.GetRulesError,
      },
      options,
    );
  }
}

export namespace Rules {
  export type CreateRuleRequestParams = {
    xAmzTarget: XAmzTargetAmazonFraudDetectorRulesApi;
  };

  export class CreateRuleError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateRuleError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteRuleRequestParams = {
    xAmzTarget: XAmzTargetDeleteRule;
  };

  export class DeleteRuleError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRuleError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetRulesRequestParams = {
    xAmzTarget: XAmzTargetGetRules;
  };

  export class GetRulesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRulesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
