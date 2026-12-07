import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonFraudDetectorOperationsApiSchema,
  type XAmzTargetAmazonFraudDetectorOperationsApi,
} from "../models/xamz-target-amazon-fraud-detector-operations-api.js";
import {
  xAmzTargetGetEventPredictionMetadataSchema,
  type XAmzTargetGetEventPredictionMetadata,
} from "../models/xamz-target-get-event-prediction-metadata.js";
import {
  xAmzTargetGetKmsEncryptionKeySchema,
  type XAmzTargetGetKmsEncryptionKey,
} from "../models/xamz-target-get-kms-encryption-key.js";
import {
  xAmzTargetGetListElementsSchema,
  type XAmzTargetGetListElements,
} from "../models/xamz-target-get-list-elements.js";
import {
  xAmzTargetGetListsMetadataSchema,
  type XAmzTargetGetListsMetadata,
} from "../models/xamz-target-get-lists-metadata.js";
import {
  xAmzTargetListEventPredictionsSchema,
  type XAmzTargetListEventPredictions,
} from "../models/xamz-target-list-event-predictions.js";
import {
  xAmzTargetPutKmsEncryptionKeySchema,
  type XAmzTargetPutKmsEncryptionKey,
} from "../models/xamz-target-put-kms-encryption-key.js";
import {
  xAmzTargetTagResourceSchema,
  type XAmzTargetTagResource,
} from "../models/xamz-target-tag-resource.js";
import {
  xAmzTargetUntagResourceSchema,
  type XAmzTargetUntagResource,
} from "../models/xamz-target-untag-resource.js";
import {
  xAmzTargetUpdateDetectorVersionMetadataSchema,
  type XAmzTargetUpdateDetectorVersionMetadata,
} from "../models/xamz-target-update-detector-version-metadata.js";
import {
  xAmzTargetUpdateDetectorVersionStatusSchema,
  type XAmzTargetUpdateDetectorVersionStatus,
} from "../models/xamz-target-update-detector-version-status.js";
import {
  xAmzTargetUpdateEventLabelSchema,
  type XAmzTargetUpdateEventLabel,
} from "../models/xamz-target-update-event-label.js";
import {
  xAmzTargetUpdateModelVersionStatusSchema,
  type XAmzTargetUpdateModelVersionStatus,
} from "../models/xamz-target-update-model-version-status.js";
import {
  xAmzTargetUpdateRuleMetadataSchema,
  type XAmzTargetUpdateRuleMetadata,
} from "../models/xamz-target-update-rule-metadata.js";
import {
  xAmzTargetUpdateRuleVersionSchema,
  type XAmzTargetUpdateRuleVersion,
} from "../models/xamz-target-update-rule-version.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Delete Events By Event Type Status
   *
   * @remarks
   * Retrieves the status of a DeleteEventsByEventType action.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetDeleteEventsByEventTypeStatusError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDeleteEventsByEventTypeStatus(
    request: Operations.GetDeleteEventsByEventTypeStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetDeleteEventsByEventTypeStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetDeleteEventsByEventTypeStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonFraudDetectorOperationsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetDeleteEventsByEventTypeStatusError,
      },
      options,
    );
  }

  /**
   * Get Event Prediction Metadata
   *
   * @remarks
   * Gets details of the past fraud predictions for the specified event ID, event type, detector ID,
   * and detector version ID that was generated in the specified time period.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetEventPredictionMetadataError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getEventPredictionMetadata(
    request: Operations.GetEventPredictionMetadataRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetEventPredictionMetadataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetEventPredictionMetadata"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetEventPredictionMetadataSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetEventPredictionMetadataError,
      },
      options,
    );
  }

  /**
   * Get KMSEncryption Key
   *
   * @remarks
   * Gets the encryption key if a KMS key has been specified to be used to encrypt content in Amazon
   * Fraud Detector.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetKmsEncryptionKeyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getKmsEncryptionKey(
    request: Operations.GetKmsEncryptionKeyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetKmsEncryptionKeyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetKMSEncryptionKey"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetKmsEncryptionKeySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetKmsEncryptionKeyError,
      },
      options,
    );
  }

  /**
   * Get List Elements
   *
   * @remarks
   * Gets all the elements in the specified list.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetListElementsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getListElements(
    request: Operations.GetListElementsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetListElementsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetListElements"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetListElementsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetListElementsError,
      },
      options,
    );
  }

  /**
   * Get Lists Metadata
   *
   * @remarks
   * Gets the metadata of either all the lists under the account or the specified list.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetListsMetadataError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getListsMetadata(
    request: Operations.GetListsMetadataRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetListsMetadataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetListsMetadata"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetListsMetadataSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetListsMetadataError,
      },
      options,
    );
  }

  /**
   * List Event Predictions
   *
   * @remarks
   * Gets a list of past predictions. The list can be filtered by detector ID, detector version ID,
   * event ID, event type, or by specifying a time period. If filter is not specified, the most
   * recent prediction is returned. For example, the following filter lists all past predictions for
   * xyz event type - { "eventType":{ "value": "xyz" }” } This is a paginated API. If you provide a
   * null maxResults, this action will retrieve a maximum of 10 records per page. If you provide a
   * maxResults, the value must be between 50 and 100. To get the next page results, provide the
   * nextToken from the response as part of your request. A null nextToken fetches the records from
   * the beginning.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListEventPredictionsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listEventPredictions(
    request: Operations.ListEventPredictionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListEventPredictionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListEventPredictions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListEventPredictionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListEventPredictionsError,
      },
      options,
    );
  }

  /**
   * Put KMSEncryption Key
   *
   * @remarks
   * Specifies the KMS key to be used to encrypt content in Amazon Fraud Detector.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutKmsEncryptionKeyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putKmsEncryptionKey(
    request: Operations.PutKmsEncryptionKeyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PutKmsEncryptionKeyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutKMSEncryptionKey"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutKmsEncryptionKeySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PutKmsEncryptionKeyError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Assigns tags to a resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.TagResourceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  tagResource(
    request: Operations.TagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.TagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.TagResourceError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Removes tags from a resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.UntagResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  untagResource(
    request: Operations.UntagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UntagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UntagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUntagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UntagResourceError,
      },
      options,
    );
  }

  /**
   * Update Detector Version Metadata
   *
   * @remarks
   * Updates the detector version's description. You can update the metadata for any detector
   * version (DRAFT, ACTIVE, or INACTIVE).
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateDetectorVersionMetadataError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateDetectorVersionMetadata(
    request: Operations.UpdateDetectorVersionMetadataRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateDetectorVersionMetadataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateDetectorVersionMetadata"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateDetectorVersionMetadataSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateDetectorVersionMetadataError,
      },
      options,
    );
  }

  /**
   * Update Detector Version Status
   *
   * @remarks
   * Updates the detector version’s status. You can perform the following promotions or demotions
   * using UpdateDetectorVersionStatus: DRAFT to ACTIVE, ACTIVE to INACTIVE, and INACTIVE to ACTIVE.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateDetectorVersionStatusError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateDetectorVersionStatus(
    request: Operations.UpdateDetectorVersionStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateDetectorVersionStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateDetectorVersionStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateDetectorVersionStatusSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateDetectorVersionStatusError,
      },
      options,
    );
  }

  /**
   * Update Event Label
   *
   * @remarks
   * Updates the specified event with a new label.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateEventLabelError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateEventLabel(
    request: Operations.UpdateEventLabelRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateEventLabelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateEventLabel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateEventLabelSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateEventLabelError,
      },
      options,
    );
  }

  /**
   * Update Model Version Status
   *
   * @remarks
   * Updates the status of a model version. You can perform the following status updates: Change the
   * TRAINING_IN_PROGRESS status to TRAINING_CANCELLED. Change the TRAINING_COMPLETE status to
   * ACTIVE. Change ACTIVE to INACTIVE.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateModelVersionStatusError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateModelVersionStatus(
    request: Operations.UpdateModelVersionStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateModelVersionStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateModelVersionStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateModelVersionStatusSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateModelVersionStatusError,
      },
      options,
    );
  }

  /**
   * Update Rule Metadata
   *
   * @remarks
   * Updates a rule's metadata. The description attribute can be updated.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateRuleMetadataError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateRuleMetadata(
    request: Operations.UpdateRuleMetadataRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateRuleMetadataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateRuleMetadata"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateRuleMetadataSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateRuleMetadataError,
      },
      options,
    );
  }

  /**
   * Update Rule Version
   *
   * @remarks
   * Updates a rule version resulting in a new rule version. Updates a rule version resulting in a
   * new rule version (version 1, 2, 3 ...).
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateRuleVersionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateRuleVersion(
    request: Operations.UpdateRuleVersionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateRuleVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateRuleVersion"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateRuleVersionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateRuleVersionError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type GetDeleteEventsByEventTypeStatusRequestParams = {
    xAmzTarget: XAmzTargetAmazonFraudDetectorOperationsApi;
  };

  export class GetDeleteEventsByEventTypeStatusError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDeleteEventsByEventTypeStatusError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetEventPredictionMetadataRequestParams = {
    xAmzTarget: XAmzTargetGetEventPredictionMetadata;
  };

  export class GetEventPredictionMetadataError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEventPredictionMetadataError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetKmsEncryptionKeyRequest = {
    xAmzTarget: XAmzTargetGetKmsEncryptionKey;
  };

  export class GetKmsEncryptionKeyError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetKmsEncryptionKeyError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetListElementsRequestParams = {
    xAmzTarget: XAmzTargetGetListElements;
  };

  export class GetListElementsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetListElementsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetListsMetadataRequestParams = {
    xAmzTarget: XAmzTargetGetListsMetadata;
  };

  export class GetListsMetadataError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetListsMetadataError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListEventPredictionsRequestParams = {
    xAmzTarget: XAmzTargetListEventPredictions;
  };

  export class ListEventPredictionsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEventPredictionsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutKmsEncryptionKeyRequestParams = {
    xAmzTarget: XAmzTargetPutKmsEncryptionKey;
  };

  export class PutKmsEncryptionKeyError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutKmsEncryptionKeyError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type TagResourceRequestParams = {
    xAmzTarget: XAmzTargetTagResource;
  };

  export class TagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UntagResourceRequestParams = {
    xAmzTarget: XAmzTargetUntagResource;
  };

  export class UntagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateDetectorVersionMetadataRequestParams = {
    xAmzTarget: XAmzTargetUpdateDetectorVersionMetadata;
  };

  export class UpdateDetectorVersionMetadataError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDetectorVersionMetadataError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateDetectorVersionStatusRequestParams = {
    xAmzTarget: XAmzTargetUpdateDetectorVersionStatus;
  };

  export class UpdateDetectorVersionStatusError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDetectorVersionStatusError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateEventLabelRequestParams = {
    xAmzTarget: XAmzTargetUpdateEventLabel;
  };

  export class UpdateEventLabelError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateEventLabelError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateModelVersionStatusRequestParams = {
    xAmzTarget: XAmzTargetUpdateModelVersionStatus;
  };

  export class UpdateModelVersionStatusError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateModelVersionStatusError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateRuleMetadataRequestParams = {
    xAmzTarget: XAmzTargetUpdateRuleMetadata;
  };

  export class UpdateRuleMetadataError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRuleMetadataError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateRuleVersionRequestParams = {
    xAmzTarget: XAmzTargetUpdateRuleVersion;
  };

  export class UpdateRuleVersionError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRuleVersionError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
