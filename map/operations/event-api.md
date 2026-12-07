<!-- Generated file — do not edit; regenerated with the SDK. -->

# EventApi — operations

Accessor: `client.eventApi` · Source: `src/resources/event-api.ts` · 4 operations · Request and error types: namespace `EventApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-fraud-detector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteEvent

- **Signature**: `deleteEvent(request: EventApi.DeleteEventRequestParams, options?: RequestOptions): ApiPromise<undefined, EventApi.DeleteEventError>`
- **Wire**: `POST /#DeleteEvent`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `EventApi.DeleteEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventApi.DeleteEventRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonFraudDetectorEventApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonFraudDetectorEventApi` | `xAmzTargetAmazonFraudDetectorEventApiSchema` | `src/models/xamz-target-amazon-fraud-detector-event-api.ts` |

### deleteEventsByEventType

- **Signature**: `deleteEventsByEventType(request: EventApi.DeleteEventsByEventTypeRequestParams, options?: RequestOptions): ApiPromise<undefined, EventApi.DeleteEventsByEventTypeError>`
- **Wire**: `POST /#DeleteEventsByEventType`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `EventApi.DeleteEventsByEventTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventApi.DeleteEventsByEventTypeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteEventsByEventType` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteEventsByEventType` | `xAmzTargetDeleteEventsByEventTypeSchema` | `src/models/xamz-target-delete-events-by-event-type.ts` |

### getEvent

- **Signature**: `getEvent(request: EventApi.GetEventRequestParams, options?: RequestOptions): ApiPromise<undefined, EventApi.GetEventError>`
- **Wire**: `POST /#GetEvent`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `EventApi.GetEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventApi.GetEventRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetEvent` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetEvent` | `xAmzTargetGetEventSchema` | `src/models/xamz-target-get-event.ts` |

### sendEvent

- **Signature**: `sendEvent(request: EventApi.SendEventRequestParams, options?: RequestOptions): ApiPromise<undefined, EventApi.SendEventError>`
- **Wire**: `POST /#SendEvent`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `EventApi.SendEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventApi.SendEventRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSendEvent` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSendEvent` | `xAmzTargetSendEventSchema` | `src/models/xamz-target-send-event.ts` |

