import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonFraudDetectorEntityTypeApiSchema,
  type XAmzTargetAmazonFraudDetectorEntityTypeApi,
} from "../models/xamz-target-amazon-fraud-detector-entity-type-api.js";
import {
  xAmzTargetGetEntityTypesSchema,
  type XAmzTargetGetEntityTypes,
} from "../models/xamz-target-get-entity-types.js";
import {
  xAmzTargetPutEntityTypeSchema,
  type XAmzTargetPutEntityType,
} from "../models/xamz-target-put-entity-type.js";
import type { Servers } from "../servers.js";

export class EntityTypeApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Entity Type
   *
   * @remarks
   * Deletes an entity type. You cannot delete an entity type that is included in an event type.
   * When you delete an entity type, Amazon Fraud Detector permanently deletes that entity type and
   * the data is no longer stored in Amazon Fraud Detector.
   *
   * @returns Success
   *
   * @throws {@link EntityTypeApi.DeleteEntityTypeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteEntityType(
    request: EntityTypeApi.DeleteEntityTypeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, EntityTypeApi.DeleteEntityTypeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteEntityType"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonFraudDetectorEntityTypeApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: EntityTypeApi.DeleteEntityTypeError,
      },
      options,
    );
  }

  /**
   * Get Entity Types
   *
   * @remarks
   * Gets all entity types or a specific entity type if a name is specified. This is a paginated
   * API. If you provide a null maxResults, this action retrieves a maximum of 10 records per page.
   * If you provide a maxResults, the value must be between 5 and 10. To get the next page results,
   * provide the pagination token from the GetEntityTypesResponse as part of your request. A null
   * pagination token fetches the records from the beginning.
   *
   * @returns Success
   *
   * @throws {@link EntityTypeApi.GetEntityTypesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getEntityTypes(
    request: EntityTypeApi.GetEntityTypesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, EntityTypeApi.GetEntityTypesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetEntityTypes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetEntityTypesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: EntityTypeApi.GetEntityTypesError,
      },
      options,
    );
  }

  /**
   * Put Entity Type
   *
   * @remarks
   * Creates or updates an entity type. An entity represents who is performing the event. As part of
   * a fraud prediction, you pass the entity ID to indicate the specific entity who performed the
   * event. An entity type classifies the entity. Example classifications include customer,
   * merchant, or account.
   *
   * @returns Success
   *
   * @throws {@link EntityTypeApi.PutEntityTypeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putEntityType(
    request: EntityTypeApi.PutEntityTypeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, EntityTypeApi.PutEntityTypeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutEntityType"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutEntityTypeSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: EntityTypeApi.PutEntityTypeError,
      },
      options,
    );
  }
}

export namespace EntityTypeApi {
  export type DeleteEntityTypeRequestParams = {
    xAmzTarget: XAmzTargetAmazonFraudDetectorEntityTypeApi;
  };

  export class DeleteEntityTypeError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEntityTypeError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetEntityTypesRequestParams = {
    xAmzTarget: XAmzTargetGetEntityTypes;
  };

  export class GetEntityTypesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEntityTypesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutEntityTypeRequestParams = {
    xAmzTarget: XAmzTargetPutEntityType;
  };

  export class PutEntityTypeError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutEntityTypeError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
