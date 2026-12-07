import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonFraudDetectorVariableApiSchema,
  type XAmzTargetAmazonFraudDetectorVariableApi,
} from "../models/xamz-target-amazon-fraud-detector-variable-api.js";
import {
  xAmzTargetBatchGetVariableSchema,
  type XAmzTargetBatchGetVariable,
} from "../models/xamz-target-batch-get-variable.js";
import {
  xAmzTargetCreateVariableSchema,
  type XAmzTargetCreateVariable,
} from "../models/xamz-target-create-variable.js";
import {
  xAmzTargetDeleteVariableSchema,
  type XAmzTargetDeleteVariable,
} from "../models/xamz-target-delete-variable.js";
import {
  xAmzTargetGetVariablesSchema,
  type XAmzTargetGetVariables,
} from "../models/xamz-target-get-variables.js";
import {
  xAmzTargetUpdateVariableSchema,
  type XAmzTargetUpdateVariable,
} from "../models/xamz-target-update-variable.js";
import type { Servers } from "../servers.js";

export class VariableApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Create Variable
   *
   * @remarks
   * Creates a batch of variables.
   *
   * @returns Success
   *
   * @throws {@link VariableApi.BatchCreateVariableApiError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchCreateVariable(
    request: VariableApi.BatchCreateVariableRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, VariableApi.BatchCreateVariableApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchCreateVariable"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonFraudDetectorVariableApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: VariableApi.BatchCreateVariableApiError,
      },
      options,
    );
  }

  /**
   * Batch Get Variable
   *
   * @remarks
   * Gets a batch of variables.
   *
   * @returns Success
   *
   * @throws {@link VariableApi.BatchGetVariableApiError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetVariable(
    request: VariableApi.BatchGetVariableRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, VariableApi.BatchGetVariableApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchGetVariable"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetBatchGetVariableSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: VariableApi.BatchGetVariableApiError,
      },
      options,
    );
  }

  /**
   * Create Variable
   *
   * @remarks
   * Creates a variable.
   *
   * @returns Success
   *
   * @throws {@link VariableApi.CreateVariableError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createVariable(
    request: VariableApi.CreateVariableRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, VariableApi.CreateVariableError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateVariable"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateVariableSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: VariableApi.CreateVariableError,
      },
      options,
    );
  }

  /**
   * Delete Variable
   *
   * @remarks
   * Deletes a variable. You can't delete variables that are included in an event type in Amazon
   * Fraud Detector. Amazon Fraud Detector automatically deletes model output variables and
   * SageMaker model output variables when you delete the model. You can't delete these variables
   * manually. When you delete a variable, Amazon Fraud Detector permanently deletes that variable
   * and the data is no longer stored in Amazon Fraud Detector.
   *
   * @returns Success
   *
   * @throws {@link VariableApi.DeleteVariableError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteVariable(
    request: VariableApi.DeleteVariableRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, VariableApi.DeleteVariableError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteVariable"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteVariableSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: VariableApi.DeleteVariableError,
      },
      options,
    );
  }

  /**
   * Get Variables
   *
   * @remarks
   * Gets all of the variables or the specific variable. This is a paginated API. Providing null
   * maxSizePerPage results in retrieving maximum of 100 records per page. If you provide
   * maxSizePerPage the value must be between 50 and 100. To get the next page result, a provide a
   * pagination token from GetVariablesResult as part of your request. Null pagination token fetches
   * the records from the beginning.
   *
   * @returns Success
   *
   * @throws {@link VariableApi.GetVariablesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getVariables(
    request: VariableApi.GetVariablesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, VariableApi.GetVariablesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetVariables"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetVariablesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: VariableApi.GetVariablesError,
      },
      options,
    );
  }

  /**
   * Update Variable
   *
   * @remarks
   * Updates a variable.
   *
   * @returns Success
   *
   * @throws {@link VariableApi.UpdateVariableError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateVariable(
    request: VariableApi.UpdateVariableRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, VariableApi.UpdateVariableError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateVariable"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateVariableSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: VariableApi.UpdateVariableError,
      },
      options,
    );
  }
}

export namespace VariableApi {
  export type BatchCreateVariableRequestParams = {
    xAmzTarget: XAmzTargetAmazonFraudDetectorVariableApi;
  };

  export class BatchCreateVariableApiError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchCreateVariableApiError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type BatchGetVariableRequestParams = {
    xAmzTarget: XAmzTargetBatchGetVariable;
  };

  export class BatchGetVariableApiError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetVariableApiError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreateVariableRequestParams = {
    xAmzTarget: XAmzTargetCreateVariable;
  };

  export class CreateVariableError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateVariableError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteVariableRequestParams = {
    xAmzTarget: XAmzTargetDeleteVariable;
  };

  export class DeleteVariableError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteVariableError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetVariablesRequestParams = {
    xAmzTarget: XAmzTargetGetVariables;
  };

  export class GetVariablesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetVariablesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateVariableRequestParams = {
    xAmzTarget: XAmzTargetUpdateVariable;
  };

  export class UpdateVariableError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateVariableError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
