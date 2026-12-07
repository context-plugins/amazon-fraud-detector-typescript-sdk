import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonFraudDetectorLabelsApiSchema,
  type XAmzTargetAmazonFraudDetectorLabelsApi,
} from "../models/xamz-target-amazon-fraud-detector-labels-api.js";
import { xAmzTargetGetLabelsSchema, type XAmzTargetGetLabels } from "../models/xamz-target-get-labels.js";
import { xAmzTargetPutLabelSchema, type XAmzTargetPutLabel } from "../models/xamz-target-put-label.js";
import type { Servers } from "../servers.js";

export class Labels {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Label
   *
   * @remarks
   * Deletes a label. You cannot delete labels that are included in an event type in Amazon Fraud
   * Detector. You cannot delete a label assigned to an event ID. You must first delete the relevant
   * event ID. When you delete a label, Amazon Fraud Detector permanently deletes that label and the
   * data is no longer stored in Amazon Fraud Detector.
   *
   * @returns Success
   *
   * @throws {@link Labels.DeleteLabelError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteLabel(
    request: Labels.DeleteLabelRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Labels.DeleteLabelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteLabel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonFraudDetectorLabelsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Labels.DeleteLabelError,
      },
      options,
    );
  }

  /**
   * Get Labels
   *
   * @remarks
   * Gets all labels or a specific label if name is provided. This is a paginated API. If you
   * provide a null maxResults, this action retrieves a maximum of 50 records per page. If you
   * provide a maxResults, the value must be between 10 and 50. To get the next page results,
   * provide the pagination token from the GetGetLabelsResponse as part of your request. A null
   * pagination token fetches the records from the beginning.
   *
   * @returns Success
   *
   * @throws {@link Labels.GetLabelsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getLabels(
    request: Labels.GetLabelsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Labels.GetLabelsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetLabels"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetLabelsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Labels.GetLabelsError,
      },
      options,
    );
  }

  /**
   * Put Label
   *
   * @remarks
   * Creates or updates label. A label classifies an event as fraudulent or legitimate. Labels are
   * associated with event types and used to train supervised machine learning models in Amazon
   * Fraud Detector.
   *
   * @returns Success
   *
   * @throws {@link Labels.PutLabelError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putLabel(
    request: Labels.PutLabelRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Labels.PutLabelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutLabel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutLabelSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Labels.PutLabelError,
      },
      options,
    );
  }
}

export namespace Labels {
  export type DeleteLabelRequestParams = {
    xAmzTarget: XAmzTargetAmazonFraudDetectorLabelsApi;
  };

  export class DeleteLabelError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteLabelError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetLabelsRequestParams = {
    xAmzTarget: XAmzTargetGetLabels;
  };

  export class GetLabelsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLabelsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutLabelRequestParams = {
    xAmzTarget: XAmzTargetPutLabel;
  };

  export class PutLabelError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutLabelError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
