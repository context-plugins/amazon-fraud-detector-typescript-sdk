import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonFraudDetectorOutcomeApiSchema,
  type XAmzTargetAmazonFraudDetectorOutcomeApi,
} from "../models/xamz-target-amazon-fraud-detector-outcome-api.js";
import {
  xAmzTargetGetOutcomesSchema,
  type XAmzTargetGetOutcomes,
} from "../models/xamz-target-get-outcomes.js";
import { xAmzTargetPutOutcomeSchema, type XAmzTargetPutOutcome } from "../models/xamz-target-put-outcome.js";
import type { Servers } from "../servers.js";

export class OutcomeApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Outcome
   *
   * @remarks
   * Deletes an outcome. You cannot delete an outcome that is used in a rule version. When you
   * delete an outcome, Amazon Fraud Detector permanently deletes that outcome and the data is no
   * longer stored in Amazon Fraud Detector.
   *
   * @returns Success
   *
   * @throws {@link OutcomeApi.DeleteOutcomeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteOutcome(
    request: OutcomeApi.DeleteOutcomeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, OutcomeApi.DeleteOutcomeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteOutcome"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonFraudDetectorOutcomeApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: OutcomeApi.DeleteOutcomeError,
      },
      options,
    );
  }

  /**
   * Get Outcomes
   *
   * @remarks
   * Gets one or more outcomes. This is a paginated API. If you provide a null maxResults, this
   * actions retrieves a maximum of 100 records per page. If you provide a maxResults, the value
   * must be between 50 and 100. To get the next page results, provide the pagination token from the
   * GetOutcomesResult as part of your request. A null pagination token fetches the records from the
   * beginning.
   *
   * @returns Success
   *
   * @throws {@link OutcomeApi.GetOutcomesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getOutcomes(
    request: OutcomeApi.GetOutcomesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, OutcomeApi.GetOutcomesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetOutcomes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetOutcomesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: OutcomeApi.GetOutcomesError,
      },
      options,
    );
  }

  /**
   * Put Outcome
   *
   * @remarks
   * Creates or updates an outcome.
   *
   * @returns Success
   *
   * @throws {@link OutcomeApi.PutOutcomeError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putOutcome(
    request: OutcomeApi.PutOutcomeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, OutcomeApi.PutOutcomeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutOutcome"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutOutcomeSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: OutcomeApi.PutOutcomeError,
      },
      options,
    );
  }
}

export namespace OutcomeApi {
  export type DeleteOutcomeRequestParams = {
    xAmzTarget: XAmzTargetAmazonFraudDetectorOutcomeApi;
  };

  export class DeleteOutcomeError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteOutcomeError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetOutcomesRequestParams = {
    xAmzTarget: XAmzTargetGetOutcomes;
  };

  export class GetOutcomesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetOutcomesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutOutcomeRequestParams = {
    xAmzTarget: XAmzTargetPutOutcome;
  };

  export class PutOutcomeError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutOutcomeError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
