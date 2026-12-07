<!-- Generated file — do not edit; regenerated with the SDK. -->

# List — operations

Accessor: `client.list` · Source: `src/resources/list.ts` · 3 operations · Request and error types: namespace `List`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-fraud-detector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createList

- **Signature**: `createList(request: List.CreateListRequestParams, options?: RequestOptions): ApiPromise<undefined, List.CreateListError>`
- **Wire**: `POST /#CreateList`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `List.CreateListError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `List.CreateListRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonFraudDetectorListApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonFraudDetectorListApi` | `xAmzTargetAmazonFraudDetectorListApiSchema` | `src/models/xamz-target-amazon-fraud-detector-list-api.ts` |

### deleteList

- **Signature**: `deleteList(request: List.DeleteListRequestParams, options?: RequestOptions): ApiPromise<undefined, List.DeleteListError>`
- **Wire**: `POST /#DeleteList`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `List.DeleteListError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `List.DeleteListRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteList` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteList` | `xAmzTargetDeleteListSchema` | `src/models/xamz-target-delete-list.ts` |

### updateList

- **Signature**: `updateList(request: List.UpdateListRequestParams, options?: RequestOptions): ApiPromise<undefined, List.UpdateListError>`
- **Wire**: `POST /#UpdateList`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `List.UpdateListError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `List.UpdateListRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateList` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateList` | `xAmzTargetUpdateListSchema` | `src/models/xamz-target-update-list.ts` |

