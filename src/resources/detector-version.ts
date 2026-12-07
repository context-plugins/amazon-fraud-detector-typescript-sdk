import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonFraudDetectorDetectorVersionApiSchema,
  type XAmzTargetAmazonFraudDetectorDetectorVersionApi,
} from "../models/xamz-target-amazon-fraud-detector-detector-version-api.js";
import {
  xAmzTargetDeleteDetectorVersionSchema,
  type XAmzTargetDeleteDetectorVersion,
} from "../models/xamz-target-delete-detector-version.js";
import {
  xAmzTargetGetDetectorVersionSchema,
  type XAmzTargetGetDetectorVersion,
} from "../models/xamz-target-get-detector-version.js";
import {
  xAmzTargetUpdateDetectorVersionSchema,
  type XAmzTargetUpdateDetectorVersion,
} from "../models/xamz-target-update-detector-version.js";
import type { Servers } from "../servers.js";

export class DetectorVersion {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Detector Version
   *
   * @remarks
   * Creates a detector version. The detector version starts in a DRAFT status.
   *
   * @returns Success
   *
   * @throws {@link DetectorVersion.CreateDetectorVersionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDetectorVersion(
    request: DetectorVersion.CreateDetectorVersionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DetectorVersion.CreateDetectorVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateDetectorVersion"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonFraudDetectorDetectorVersionApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DetectorVersion.CreateDetectorVersionError,
      },
      options,
    );
  }

  /**
   * Delete Detector Version
   *
   * @remarks
   * Deletes the detector version. You cannot delete detector versions that are in ACTIVE status.
   * When you delete a detector version, Amazon Fraud Detector permanently deletes the detector and
   * the data is no longer stored in Amazon Fraud Detector.
   *
   * @returns Success
   *
   * @throws {@link DetectorVersion.DeleteDetectorVersionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDetectorVersion(
    request: DetectorVersion.DeleteDetectorVersionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DetectorVersion.DeleteDetectorVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteDetectorVersion"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteDetectorVersionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DetectorVersion.DeleteDetectorVersionError,
      },
      options,
    );
  }

  /**
   * Get Detector Version
   *
   * @remarks
   * Gets a particular detector version.
   *
   * @returns Success
   *
   * @throws {@link DetectorVersion.GetDetectorVersionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDetectorVersion(
    request: DetectorVersion.GetDetectorVersionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DetectorVersion.GetDetectorVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetDetectorVersion"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetDetectorVersionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DetectorVersion.GetDetectorVersionError,
      },
      options,
    );
  }

  /**
   * Update Detector Version
   *
   * @remarks
   * Updates a detector version. The detector version attributes that you can update include models,
   * external model endpoints, rules, rule execution mode, and description. You can only update a
   * DRAFT detector version.
   *
   * @returns Success
   *
   * @throws {@link DetectorVersion.UpdateDetectorVersionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateDetectorVersion(
    request: DetectorVersion.UpdateDetectorVersionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DetectorVersion.UpdateDetectorVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateDetectorVersion"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateDetectorVersionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DetectorVersion.UpdateDetectorVersionError,
      },
      options,
    );
  }
}

export namespace DetectorVersion {
  export type CreateDetectorVersionRequestParams = {
    xAmzTarget: XAmzTargetAmazonFraudDetectorDetectorVersionApi;
  };

  export class CreateDetectorVersionError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDetectorVersionError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteDetectorVersionRequestParams = {
    xAmzTarget: XAmzTargetDeleteDetectorVersion;
  };

  export class DeleteDetectorVersionError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDetectorVersionError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetDetectorVersionRequestParams = {
    xAmzTarget: XAmzTargetGetDetectorVersion;
  };

  export class GetDetectorVersionError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDetectorVersionError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateDetectorVersionRequestParams = {
    xAmzTarget: XAmzTargetUpdateDetectorVersion;
  };

  export class UpdateDetectorVersionError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDetectorVersionError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
