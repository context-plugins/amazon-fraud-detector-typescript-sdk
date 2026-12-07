<!-- Generated file — do not edit; regenerated with the SDK. -->

# EventTypes — operations

Accessor: `client.eventTypes` · Source: `src/resources/event-types.ts` · 3 operations · Request and error types: namespace `EventTypes`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-fraud-detector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteEventType

- **Signature**: `deleteEventType(request: EventTypes.DeleteEventTypeRequestParams, options?: RequestOptions): ApiPromise<undefined, EventTypes.DeleteEventTypeError>`
- **Wire**: `POST /#DeleteEventType`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `EventTypes.DeleteEventTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventTypes.DeleteEventTypeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonFraudDetectorEventTypesApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonFraudDetectorEventTypesApi` | `xAmzTargetAmazonFraudDetectorEventTypesApiSchema` | `src/models/xamz-target-amazon-fraud-detector-event-types-api.ts` |

### getEventTypes

- **Signature**: `getEventTypes(request: EventTypes.GetEventTypesRequestParams, options?: RequestOptions): ApiPromise<undefined, EventTypes.GetEventTypesError>`
- **Wire**: `POST /#GetEventTypes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `EventTypes.GetEventTypesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventTypes.GetEventTypesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetEventTypes` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetEventTypes` | `xAmzTargetGetEventTypesSchema` | `src/models/xamz-target-get-event-types.ts` |

### putEventType

- **Signature**: `putEventType(request: EventTypes.PutEventTypeRequestParams, options?: RequestOptions): ApiPromise<undefined, EventTypes.PutEventTypeError>`
- **Wire**: `POST /#PutEventType`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `EventTypes.PutEventTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventTypes.PutEventTypeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutEventType` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutEventType` | `xAmzTargetPutEventTypeSchema` | `src/models/xamz-target-put-event-type.ts` |

