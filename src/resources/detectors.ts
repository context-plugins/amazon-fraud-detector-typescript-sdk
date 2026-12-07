import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonFraudDetectorDetectorsApiSchema,
  type XAmzTargetAmazonFraudDetectorDetectorsApi,
} from "../models/xamz-target-amazon-fraud-detector-detectors-api.js";
import {
  xAmzTargetDescribeDetectorSchema,
  type XAmzTargetDescribeDetector,
} from "../models/xamz-target-describe-detector.js";
import {
  xAmzTargetGetDetectorsSchema,
  type XAmzTargetGetDetectors,
} from "../models/xamz-target-get-detectors.js";
import {
  xAmzTargetPutDetectorSchema,
  type XAmzTargetPutDetector,
} from "../models/xamz-target-put-detector.js";
import type { Servers } from "../servers.js";

export class Detectors {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Detector
   *
   * @remarks
   * Deletes the detector. Before deleting a detector, you must first delete all detector versions
   * and rule versions associated with the detector. When you delete a detector, Amazon Fraud
   * Detector permanently deletes the detector and the data is no longer stored in Amazon Fraud
   * Detector.
   *
   * @returns Success
   *
   * @throws {@link Detectors.DeleteDetectorError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDetector(
    request: Detectors.DeleteDetectorRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Detectors.DeleteDetectorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteDetector"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonFraudDetectorDetectorsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Detectors.DeleteDetectorError,
      },
      options,
    );
  }

  /**
   * Describe Detector
   *
   * @remarks
   * Gets all versions for a specified detector.
   *
   * @returns Success
   *
   * @throws {@link Detectors.DescribeDetectorError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDetector(
    request: Detectors.DescribeDetectorRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Detectors.DescribeDetectorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeDetector"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeDetectorSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Detectors.DescribeDetectorError,
      },
      options,
    );
  }

  /**
   * Get Detectors
   *
   * @remarks
   * Gets all detectors or a single detector if a detectorId is specified. This is a paginated API.
   * If you provide a null maxResults, this action retrieves a maximum of 10 records per page. If
   * you provide a maxResults, the value must be between 5 and 10. To get the next page results,
   * provide the pagination token from the GetDetectorsResponse as part of your request. A null
   * pagination token fetches the records from the beginning.
   *
   * @returns Success
   *
   * @throws {@link Detectors.GetDetectorsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDetectors(
    request: Detectors.GetDetectorsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Detectors.GetDetectorsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetDetectors"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetDetectorsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Detectors.GetDetectorsError,
      },
      options,
    );
  }

  /**
   * Put Detector
   *
   * @remarks
   * Creates or updates a detector.
   *
   * @returns Success
   *
   * @throws {@link Detectors.PutDetectorError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putDetector(
    request: Detectors.PutDetectorRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Detectors.PutDetectorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutDetector"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutDetectorSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Detectors.PutDetectorError,
      },
      options,
    );
  }
}

export namespace Detectors {
  export type DeleteDetectorRequestParams = {
    xAmzTarget: XAmzTargetAmazonFraudDetectorDetectorsApi;
  };

  export class DeleteDetectorError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDetectorError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDetectorRequestParams = {
    xAmzTarget: XAmzTargetDescribeDetector;
  };

  export class DescribeDetectorError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDetectorError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetDetectorsRequestParams = {
    xAmzTarget: XAmzTargetGetDetectors;
  };

  export class GetDetectorsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDetectorsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutDetectorRequestParams = {
    xAmzTarget: XAmzTargetPutDetector;
  };

  export class PutDetectorError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutDetectorError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
