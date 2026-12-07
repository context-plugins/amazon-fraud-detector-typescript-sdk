import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonFraudDetectorExternalModelApiSchema,
  type XAmzTargetAmazonFraudDetectorExternalModelApi,
} from "../models/xamz-target-amazon-fraud-detector-external-model-api.js";
import {
  xAmzTargetGetExternalModelsSchema,
  type XAmzTargetGetExternalModels,
} from "../models/xamz-target-get-external-models.js";
import {
  xAmzTargetPutExternalModelSchema,
  type XAmzTargetPutExternalModel,
} from "../models/xamz-target-put-external-model.js";
import type { Servers } from "../servers.js";

export class ExternalModelApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete External Model
   *
   * @remarks
   * Removes a SageMaker model from Amazon Fraud Detector. You can remove an Amazon SageMaker model
   * if it is not associated with a detector version. Removing a SageMaker model disconnects it from
   * Amazon Fraud Detector, but the model remains available in SageMaker.
   *
   * @returns Success
   *
   * @throws {@link ExternalModelApi.DeleteExternalModelError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteExternalModel(
    request: ExternalModelApi.DeleteExternalModelRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ExternalModelApi.DeleteExternalModelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteExternalModel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonFraudDetectorExternalModelApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ExternalModelApi.DeleteExternalModelError,
      },
      options,
    );
  }

  /**
   * Get External Models
   *
   * @remarks
   * Gets the details for one or more Amazon SageMaker models that have been imported into the
   * service. This is a paginated API. If you provide a null maxResults, this actions retrieves a
   * maximum of 10 records per page. If you provide a maxResults, the value must be between 5 and
   * 10. To get the next page results, provide the pagination token from the GetExternalModelsResult
   * as part of your request. A null pagination token fetches the records from the beginning.
   *
   * @returns Success
   *
   * @throws {@link ExternalModelApi.GetExternalModelsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getExternalModels(
    request: ExternalModelApi.GetExternalModelsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ExternalModelApi.GetExternalModelsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetExternalModels"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetExternalModelsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ExternalModelApi.GetExternalModelsError,
      },
      options,
    );
  }

  /**
   * Put External Model
   *
   * @remarks
   * Creates or updates an Amazon SageMaker model endpoint. You can also use this action to update
   * the configuration of the model endpoint, including the IAM role and/or the mapped variables.
   *
   * @returns Success
   *
   * @throws {@link ExternalModelApi.PutExternalModelError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putExternalModel(
    request: ExternalModelApi.PutExternalModelRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ExternalModelApi.PutExternalModelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutExternalModel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutExternalModelSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ExternalModelApi.PutExternalModelError,
      },
      options,
    );
  }
}

export namespace ExternalModelApi {
  export type DeleteExternalModelRequestParams = {
    xAmzTarget: XAmzTargetAmazonFraudDetectorExternalModelApi;
  };

  export class DeleteExternalModelError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteExternalModelError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetExternalModelsRequestParams = {
    xAmzTarget: XAmzTargetGetExternalModels;
  };

  export class GetExternalModelsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetExternalModelsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutExternalModelRequestParams = {
    xAmzTarget: XAmzTargetPutExternalModel;
  };

  export class PutExternalModelError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutExternalModelError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
