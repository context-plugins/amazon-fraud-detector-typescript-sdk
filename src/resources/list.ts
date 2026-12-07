import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonFraudDetectorListApiSchema,
  type XAmzTargetAmazonFraudDetectorListApi,
} from "../models/xamz-target-amazon-fraud-detector-list-api.js";
import { xAmzTargetDeleteListSchema, type XAmzTargetDeleteList } from "../models/xamz-target-delete-list.js";
import { xAmzTargetUpdateListSchema, type XAmzTargetUpdateList } from "../models/xamz-target-update-list.js";
import type { Servers } from "../servers.js";

export class List {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create List
   *
   * @remarks
   * Creates a list. List is a set of input data for a variable in your event dataset. You use the
   * input data in a rule that's associated with your detector. For more information, see Lists.
   *
   * @returns Success
   *
   * @throws {@link List.CreateListError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createList(
    request: List.CreateListRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, List.CreateListError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateList"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonFraudDetectorListApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: List.CreateListError,
      },
      options,
    );
  }

  /**
   * Delete List
   *
   * @remarks
   * Deletes the list, provided it is not used in a rule. When you delete a list, Amazon Fraud
   * Detector permanently deletes that list and the elements in the list.
   *
   * @returns Success
   *
   * @throws {@link List.DeleteListError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteList(
    request: List.DeleteListRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, List.DeleteListError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteList"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteListSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: List.DeleteListError,
      },
      options,
    );
  }

  /**
   * Update List
   *
   * @remarks
   * Updates a list.
   *
   * @returns Success
   *
   * @throws {@link List.UpdateListError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateList(
    request: List.UpdateListRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, List.UpdateListError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateList"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateListSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: List.UpdateListError,
      },
      options,
    );
  }
}

export namespace List {
  export type CreateListRequestParams = {
    xAmzTarget: XAmzTargetAmazonFraudDetectorListApi;
  };

  export class CreateListError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateListError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteListRequestParams = {
    xAmzTarget: XAmzTargetDeleteList;
  };

  export class DeleteListError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteListError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateListRequestParams = {
    xAmzTarget: XAmzTargetUpdateList;
  };

  export class UpdateListError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateListError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
