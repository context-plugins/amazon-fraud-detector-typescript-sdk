import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonFraudDetectorModelsApiSchema,
  type XAmzTargetAmazonFraudDetectorModelsApi,
} from "../models/xamz-target-amazon-fraud-detector-models-api.js";
import {
  xAmzTargetDeleteModelSchema,
  type XAmzTargetDeleteModel,
} from "../models/xamz-target-delete-model.js";
import { xAmzTargetGetModelsSchema, type XAmzTargetGetModels } from "../models/xamz-target-get-models.js";
import {
  xAmzTargetUpdateModelSchema,
  type XAmzTargetUpdateModel,
} from "../models/xamz-target-update-model.js";
import type { Servers } from "../servers.js";

export class Models {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Model
   *
   * @remarks
   * Creates a model using the specified model type.
   *
   * @returns Success
   *
   * @throws {@link Models.CreateModelError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createModel(
    request: Models.CreateModelRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Models.CreateModelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateModel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonFraudDetectorModelsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Models.CreateModelError,
      },
      options,
    );
  }

  /**
   * Delete Model
   *
   * @remarks
   * Deletes a model. You can delete models and model versions in Amazon Fraud Detector, provided
   * that they are not associated with a detector version. When you delete a model, Amazon Fraud
   * Detector permanently deletes that model and the data is no longer stored in Amazon Fraud
   * Detector.
   *
   * @returns Success
   *
   * @throws {@link Models.DeleteModelError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteModel(
    request: Models.DeleteModelRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Models.DeleteModelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteModel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteModelSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Models.DeleteModelError,
      },
      options,
    );
  }

  /**
   * Get Models
   *
   * @remarks
   * Gets one or more models. Gets all models for the Amazon Web Services account if no model type
   * and no model id provided. Gets all models for the Amazon Web Services account and model type,
   * if the model type is specified but model id is not provided. Gets a specific model if (model
   * type, model id) tuple is specified. This is a paginated API. If you provide a null maxResults,
   * this action retrieves a maximum of 10 records per page. If you provide a maxResults, the value
   * must be between 1 and 10. To get the next page results, provide the pagination token from the
   * response as part of your request. A null pagination token fetches the records from the
   * beginning.
   *
   * @returns Success
   *
   * @throws {@link Models.GetModelsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getModels(
    request: Models.GetModelsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Models.GetModelsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetModels"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetModelsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Models.GetModelsError,
      },
      options,
    );
  }

  /**
   * Update Model
   *
   * @remarks
   * Updates model description.
   *
   * @returns Success
   *
   * @throws {@link Models.UpdateModelError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateModel(
    request: Models.UpdateModelRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Models.UpdateModelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateModel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateModelSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Models.UpdateModelError,
      },
      options,
    );
  }
}

export namespace Models {
  export type CreateModelRequestParams = {
    xAmzTarget: XAmzTargetAmazonFraudDetectorModelsApi;
  };

  export class CreateModelError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateModelError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteModelRequestParams = {
    xAmzTarget: XAmzTargetDeleteModel;
  };

  export class DeleteModelError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteModelError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetModelsRequestParams = {
    xAmzTarget: XAmzTargetGetModels;
  };

  export class GetModelsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetModelsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateModelRequestParams = {
    xAmzTarget: XAmzTargetUpdateModel;
  };

  export class UpdateModelError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateModelError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
