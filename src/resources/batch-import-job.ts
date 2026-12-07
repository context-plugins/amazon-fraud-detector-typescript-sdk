import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetCreateBatchImportJobSchema,
  type XAmzTargetCreateBatchImportJob,
} from "../models/xamz-target-create-batch-import-job.js";
import {
  xAmzTargetDeleteBatchImportJobSchema,
  type XAmzTargetDeleteBatchImportJob,
} from "../models/xamz-target-delete-batch-import-job.js";
import {
  xAmzTargetGetBatchImportJobsSchema,
  type XAmzTargetGetBatchImportJobs,
} from "../models/xamz-target-get-batch-import-jobs.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class BatchImportJob {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Batch Import Job
   *
   * @remarks
   * Cancels an in-progress batch import job.
   *
   * @returns Success
   *
   * @throws {@link BatchImportJob.CancelBatchImportJobError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  cancelBatchImportJob(
    request: BatchImportJob.CancelBatchImportJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BatchImportJob.CancelBatchImportJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CancelBatchImportJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BatchImportJob.CancelBatchImportJobError,
      },
      options,
    );
  }

  /**
   * Create Batch Import Job
   *
   * @remarks
   * Creates a batch import job.
   *
   * @returns Success
   *
   * @throws {@link BatchImportJob.CreateBatchImportJobError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createBatchImportJob(
    request: BatchImportJob.CreateBatchImportJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BatchImportJob.CreateBatchImportJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateBatchImportJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateBatchImportJobSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BatchImportJob.CreateBatchImportJobError,
      },
      options,
    );
  }

  /**
   * Delete Batch Import Job
   *
   * @remarks
   * Deletes the specified batch import job ID record. This action does not delete the data that was
   * batch imported.
   *
   * @returns Success
   *
   * @throws {@link BatchImportJob.DeleteBatchImportJobError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteBatchImportJob(
    request: BatchImportJob.DeleteBatchImportJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BatchImportJob.DeleteBatchImportJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteBatchImportJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteBatchImportJobSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BatchImportJob.DeleteBatchImportJobError,
      },
      options,
    );
  }

  /**
   * Get Batch Import Jobs
   *
   * @remarks
   * Gets all batch import jobs or a specific job of the specified ID. This is a paginated API. If
   * you provide a null maxResults, this action retrieves a maximum of 50 records per page. If you
   * provide a maxResults, the value must be between 1 and 50. To get the next page results, provide
   * the pagination token from the GetBatchImportJobsResponse as part of your request. A null
   * pagination token fetches the records from the beginning.
   *
   * @returns Success
   *
   * @throws {@link BatchImportJob.GetBatchImportJobsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getBatchImportJobs(
    request: BatchImportJob.GetBatchImportJobsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BatchImportJob.GetBatchImportJobsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetBatchImportJobs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetBatchImportJobsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BatchImportJob.GetBatchImportJobsError,
      },
      options,
    );
  }
}

export namespace BatchImportJob {
  export type CancelBatchImportJobRequestParams = {
    xAmzTarget: XAmzTarget;
  };

  export class CancelBatchImportJobError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelBatchImportJobError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreateBatchImportJobRequestParams = {
    xAmzTarget: XAmzTargetCreateBatchImportJob;
  };

  export class CreateBatchImportJobError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateBatchImportJobError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteBatchImportJobRequestParams = {
    xAmzTarget: XAmzTargetDeleteBatchImportJob;
  };

  export class DeleteBatchImportJobError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteBatchImportJobError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetBatchImportJobsRequestParams = {
    xAmzTarget: XAmzTargetGetBatchImportJobs;
  };

  export class GetBatchImportJobsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBatchImportJobsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
