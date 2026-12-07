import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonFraudDetectorBatchPredictionJobApiSchema,
  type XAmzTargetAmazonFraudDetectorBatchPredictionJobApi,
} from "../models/xamz-target-amazon-fraud-detector-batch-prediction-job-api.js";
import {
  xAmzTargetCreateBatchPredictionJobSchema,
  type XAmzTargetCreateBatchPredictionJob,
} from "../models/xamz-target-create-batch-prediction-job.js";
import {
  xAmzTargetDeleteBatchPredictionJobSchema,
  type XAmzTargetDeleteBatchPredictionJob,
} from "../models/xamz-target-delete-batch-prediction-job.js";
import {
  xAmzTargetGetBatchPredictionJobsSchema,
  type XAmzTargetGetBatchPredictionJobs,
} from "../models/xamz-target-get-batch-prediction-jobs.js";
import type { Servers } from "../servers.js";

export class BatchPredictionJob {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Batch Prediction Job
   *
   * @remarks
   * Cancels the specified batch prediction job.
   *
   * @returns Success
   *
   * @throws {@link BatchPredictionJob.CancelBatchPredictionJobError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  cancelBatchPredictionJob(
    request: BatchPredictionJob.CancelBatchPredictionJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BatchPredictionJob.CancelBatchPredictionJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CancelBatchPredictionJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonFraudDetectorBatchPredictionJobApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BatchPredictionJob.CancelBatchPredictionJobError,
      },
      options,
    );
  }

  /**
   * Create Batch Prediction Job
   *
   * @remarks
   * Creates a batch prediction job.
   *
   * @returns Success
   *
   * @throws {@link BatchPredictionJob.CreateBatchPredictionJobError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createBatchPredictionJob(
    request: BatchPredictionJob.CreateBatchPredictionJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BatchPredictionJob.CreateBatchPredictionJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateBatchPredictionJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreateBatchPredictionJobSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BatchPredictionJob.CreateBatchPredictionJobError,
      },
      options,
    );
  }

  /**
   * Delete Batch Prediction Job
   *
   * @remarks
   * Deletes a batch prediction job.
   *
   * @returns Success
   *
   * @throws {@link BatchPredictionJob.DeleteBatchPredictionJobError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteBatchPredictionJob(
    request: BatchPredictionJob.DeleteBatchPredictionJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BatchPredictionJob.DeleteBatchPredictionJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteBatchPredictionJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteBatchPredictionJobSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BatchPredictionJob.DeleteBatchPredictionJobError,
      },
      options,
    );
  }

  /**
   * Get Batch Prediction Jobs
   *
   * @remarks
   * Gets all batch prediction jobs or a specific job if you specify a job ID. This is a paginated
   * API. If you provide a null maxResults, this action retrieves a maximum of 50 records per page.
   * If you provide a maxResults, the value must be between 1 and 50. To get the next page results,
   * provide the pagination token from the GetBatchPredictionJobsResponse as part of your request. A
   * null pagination token fetches the records from the beginning.
   *
   * @returns Success
   *
   * @throws {@link BatchPredictionJob.GetBatchPredictionJobsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getBatchPredictionJobs(
    request: BatchPredictionJob.GetBatchPredictionJobsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BatchPredictionJob.GetBatchPredictionJobsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetBatchPredictionJobs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetBatchPredictionJobsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BatchPredictionJob.GetBatchPredictionJobsError,
      },
      options,
    );
  }
}

export namespace BatchPredictionJob {
  export type CancelBatchPredictionJobRequestParams = {
    xAmzTarget: XAmzTargetAmazonFraudDetectorBatchPredictionJobApi;
  };

  export class CancelBatchPredictionJobError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelBatchPredictionJobError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreateBatchPredictionJobRequestParams = {
    xAmzTarget: XAmzTargetCreateBatchPredictionJob;
  };

  export class CreateBatchPredictionJobError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateBatchPredictionJobError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteBatchPredictionJobRequestParams = {
    xAmzTarget: XAmzTargetDeleteBatchPredictionJob;
  };

  export class DeleteBatchPredictionJobError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteBatchPredictionJobError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetBatchPredictionJobsRequestParams = {
    xAmzTarget: XAmzTargetGetBatchPredictionJobs;
  };

  export class GetBatchPredictionJobsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBatchPredictionJobsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
