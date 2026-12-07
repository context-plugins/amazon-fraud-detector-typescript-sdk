import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonFraudDetectorModelVersionApiSchema,
  type XAmzTargetAmazonFraudDetectorModelVersionApi,
} from "../models/xamz-target-amazon-fraud-detector-model-version-api.js";
import {
  xAmzTargetDeleteModelVersionSchema,
  type XAmzTargetDeleteModelVersion,
} from "../models/xamz-target-delete-model-version.js";
import {
  xAmzTargetDescribeModelVersionsSchema,
  type XAmzTargetDescribeModelVersions,
} from "../models/xamz-target-describe-model-versions.js";
import {
  xAmzTargetGetModelVersionSchema,
  type XAmzTargetGetModelVersion,
} from "../models/xamz-target-get-model-version.js";
import {
  xAmzTargetUpdateModelVersionSchema,
  type XAmzTargetUpdateModelVersion,
} from "../models/xamz-target-update-model-version.js";
import type { Servers } from "../servers.js";

export class ModelVersionApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Model Version
   *
   * @remarks
   * Creates a version of the model using the specified model type and model id.
   *
   * @returns Success
   *
   * @throws {@link ModelVersionApi.CreateModelVersionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createModelVersion(
    request: ModelVersionApi.CreateModelVersionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ModelVersionApi.CreateModelVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateModelVersion"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonFraudDetectorModelVersionApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ModelVersionApi.CreateModelVersionError,
      },
      options,
    );
  }

  /**
   * Delete Model Version
   *
   * @remarks
   * Deletes a model version. You can delete models and model versions in Amazon Fraud Detector,
   * provided that they are not associated with a detector version. When you delete a model version,
   * Amazon Fraud Detector permanently deletes that model version and the data is no longer stored
   * in Amazon Fraud Detector.
   *
   * @returns Success
   *
   * @throws {@link ModelVersionApi.DeleteModelVersionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteModelVersion(
    request: ModelVersionApi.DeleteModelVersionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ModelVersionApi.DeleteModelVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteModelVersion"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteModelVersionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ModelVersionApi.DeleteModelVersionError,
      },
      options,
    );
  }

  /**
   * Describe Model Versions
   *
   * @remarks
   * Gets all of the model versions for the specified model type or for the specified model type and
   * model ID. You can also get details for a single, specified model version.
   *
   * @returns Success
   *
   * @throws {@link ModelVersionApi.DescribeModelVersionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeModelVersions(
    request: ModelVersionApi.DescribeModelVersionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ModelVersionApi.DescribeModelVersionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeModelVersions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeModelVersionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ModelVersionApi.DescribeModelVersionsError,
      },
      options,
    );
  }

  /**
   * Get Model Version
   *
   * @remarks
   * Gets the details of the specified model version.
   *
   * @returns Success
   *
   * @throws {@link ModelVersionApi.GetModelVersionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getModelVersion(
    request: ModelVersionApi.GetModelVersionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ModelVersionApi.GetModelVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetModelVersion"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetModelVersionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ModelVersionApi.GetModelVersionError,
      },
      options,
    );
  }

  /**
   * Update Model Version
   *
   * @remarks
   * Updates a model version. Updating a model version retrains an existing model version using
   * updated training data and produces a new minor version of the model. You can update the
   * training data set location and data access role attributes using this action. This action
   * creates and trains a new minor version of the model, for example version 1.01, 1.02, 1.03.
   *
   * @returns Success
   *
   * @throws {@link ModelVersionApi.UpdateModelVersionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateModelVersion(
    request: ModelVersionApi.UpdateModelVersionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ModelVersionApi.UpdateModelVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateModelVersion"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateModelVersionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ModelVersionApi.UpdateModelVersionError,
      },
      options,
    );
  }
}

export namespace ModelVersionApi {
  export type CreateModelVersionRequestParams = {
    xAmzTarget: XAmzTargetAmazonFraudDetectorModelVersionApi;
  };

  export class CreateModelVersionError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateModelVersionError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteModelVersionRequestParams = {
    xAmzTarget: XAmzTargetDeleteModelVersion;
  };

  export class DeleteModelVersionError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteModelVersionError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeModelVersionsRequestParams = {
    xAmzTarget: XAmzTargetDescribeModelVersions;
  };

  export class DescribeModelVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeModelVersionsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetModelVersionRequestParams = {
    xAmzTarget: XAmzTargetGetModelVersion;
  };

  export class GetModelVersionError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetModelVersionError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateModelVersionRequestParams = {
    xAmzTarget: XAmzTargetUpdateModelVersion;
  };

  export class UpdateModelVersionError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateModelVersionError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
