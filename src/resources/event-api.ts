import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonFraudDetectorEventApiSchema,
  type XAmzTargetAmazonFraudDetectorEventApi,
} from "../models/xamz-target-amazon-fraud-detector-event-api.js";
import {
  xAmzTargetDeleteEventsByEventTypeSchema,
  type XAmzTargetDeleteEventsByEventType,
} from "../models/xamz-target-delete-events-by-event-type.js";
import { xAmzTargetGetEventSchema, type XAmzTargetGetEvent } from "../models/xamz-target-get-event.js";
import { xAmzTargetSendEventSchema, type XAmzTargetSendEvent } from "../models/xamz-target-send-event.js";
import type { Servers } from "../servers.js";

export class EventApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Event
   *
   * @remarks
   * Deletes the specified event. When you delete an event, Amazon Fraud Detector permanently
   * deletes that event and the event data is no longer stored in Amazon Fraud Detector. If
   * deleteAuditHistory is True, event data is available through search for up to 30 seconds after
   * the delete operation is completed.
   *
   * @returns Success
   *
   * @throws {@link EventApi.DeleteEventError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteEvent(
    request: EventApi.DeleteEventRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, EventApi.DeleteEventError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteEvent"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonFraudDetectorEventApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: EventApi.DeleteEventError,
      },
      options,
    );
  }

  /**
   * Delete Events By Event Type
   *
   * @remarks
   * Deletes all events of a particular event type.
   *
   * @returns Success
   *
   * @throws {@link EventApi.DeleteEventsByEventTypeError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteEventsByEventType(
    request: EventApi.DeleteEventsByEventTypeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, EventApi.DeleteEventsByEventTypeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteEventsByEventType"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteEventsByEventTypeSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: EventApi.DeleteEventsByEventTypeError,
      },
      options,
    );
  }

  /**
   * Get Event
   *
   * @remarks
   * Retrieves details of events stored with Amazon Fraud Detector. This action does not retrieve
   * prediction results.
   *
   * @returns Success
   *
   * @throws {@link EventApi.GetEventError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getEvent(
    request: EventApi.GetEventRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, EventApi.GetEventError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetEvent"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetEventSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: EventApi.GetEventError,
      },
      options,
    );
  }

  /**
   * Send Event
   *
   * @remarks
   * Stores events in Amazon Fraud Detector without generating fraud predictions for those events.
   * For example, you can use SendEvent to upload a historical dataset, which you can then later use
   * to train a model.
   *
   * @returns Success
   *
   * @throws {@link EventApi.SendEventError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonFraudDetectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  sendEvent(
    request: EventApi.SendEventRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, EventApi.SendEventError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#SendEvent"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSendEventSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: EventApi.SendEventError,
      },
      options,
    );
  }
}

export namespace EventApi {
  export type DeleteEventRequestParams = {
    xAmzTarget: XAmzTargetAmazonFraudDetectorEventApi;
  };

  export class DeleteEventError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEventError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteEventsByEventTypeRequestParams = {
    xAmzTarget: XAmzTargetDeleteEventsByEventType;
  };

  export class DeleteEventsByEventTypeError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEventsByEventTypeError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetEventRequestParams = {
    xAmzTarget: XAmzTargetGetEvent;
  };

  export class GetEventError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEventError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type SendEventRequestParams = {
    xAmzTarget: XAmzTargetSendEvent;
  };

  export class SendEventError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SendEventError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
