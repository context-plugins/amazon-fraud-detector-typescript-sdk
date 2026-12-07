import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonFraudDetectorEventTypesApiSchema,
  type XAmzTargetAmazonFraudDetectorEventTypesApi,
} from "../models/xamz-target-amazon-fraud-detector-event-types-api.js";
import {
  xAmzTargetGetEventTypesSchema,
  type XAmzTargetGetEventTypes,
} from "../models/xamz-target-get-event-types.js";
import {
  xAmzTargetPutEventTypeSchema,
  type XAmzTargetPutEventType,
} from "../models/xamz-target-put-event-type.js";
import type { Servers } from "../servers.js";

export class EventTypes {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Event Type
   *
   * @remarks
   * Deletes an event type. You cannot delete an event type that is used in a detector or a model.
   * When you delete an event type, Amazon Fraud Detector permanently deletes that event type and
   * the data is no longer stored in Amazon Fraud Detector.
   *
   * @returns Success
   *
   * @throws {@link EventTypes.DeleteEventTypeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteEventType(
    request: EventTypes.DeleteEventTypeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, EventTypes.DeleteEventTypeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteEventType"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonFraudDetectorEventTypesApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: EventTypes.DeleteEventTypeError,
      },
      options,
    );
  }

  /**
   * Get Event Types
   *
   * @remarks
   * Gets all event types or a specific event type if name is provided. This is a paginated API. If
   * you provide a null maxResults, this action retrieves a maximum of 10 records per page. If you
   * provide a maxResults, the value must be between 5 and 10. To get the next page results, provide
   * the pagination token from the GetEventTypesResponse as part of your request. A null pagination
   * token fetches the records from the beginning.
   *
   * @returns Success
   *
   * @throws {@link EventTypes.GetEventTypesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getEventTypes(
    request: EventTypes.GetEventTypesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, EventTypes.GetEventTypesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetEventTypes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetEventTypesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: EventTypes.GetEventTypesError,
      },
      options,
    );
  }

  /**
   * Put Event Type
   *
   * @remarks
   * Creates or updates an event type. An event is a business activity that is evaluated for fraud
   * risk. With Amazon Fraud Detector, you generate fraud predictions for events. An event type
   * defines the structure for an event sent to Amazon Fraud Detector. This includes the variables
   * sent as part of the event, the entity performing the event (such as a customer), and the labels
   * that classify the event. Example event types include online payment transactions, account
   * registrations, and authentications.
   *
   * @returns Success
   *
   * @throws {@link EventTypes.PutEventTypeError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putEventType(
    request: EventTypes.PutEventTypeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, EventTypes.PutEventTypeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutEventType"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutEventTypeSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: EventTypes.PutEventTypeError,
      },
      options,
    );
  }
}

export namespace EventTypes {
  export type DeleteEventTypeRequestParams = {
    xAmzTarget: XAmzTargetAmazonFraudDetectorEventTypesApi;
  };

  export class DeleteEventTypeError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEventTypeError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetEventTypesRequestParams = {
    xAmzTarget: XAmzTargetGetEventTypes;
  };

  export class GetEventTypesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEventTypesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutEventTypeRequestParams = {
    xAmzTarget: XAmzTargetPutEventType;
  };

  export class PutEventTypeError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutEventTypeError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
