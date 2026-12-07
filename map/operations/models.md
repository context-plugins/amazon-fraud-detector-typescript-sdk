<!-- Generated file — do not edit; regenerated with the SDK. -->

# Models — operations

Accessor: `client.models` · Source: `src/resources/models.ts` · 4 operations · Request and error types: namespace `Models`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-fraud-detector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createModel

- **Signature**: `createModel(request: Models.CreateModelRequestParams, options?: RequestOptions): ApiPromise<undefined, Models.CreateModelError>`
- **Wire**: `POST /#CreateModel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `Models.CreateModelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Models.CreateModelRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonFraudDetectorModelsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonFraudDetectorModelsApi` | `xAmzTargetAmazonFraudDetectorModelsApiSchema` | `src/models/xamz-target-amazon-fraud-detector-models-api.ts` |

### deleteModel

- **Signature**: `deleteModel(request: Models.DeleteModelRequestParams, options?: RequestOptions): ApiPromise<undefined, Models.DeleteModelError>`
- **Wire**: `POST /#DeleteModel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `Models.DeleteModelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Models.DeleteModelRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteModel` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteModel` | `xAmzTargetDeleteModelSchema` | `src/models/xamz-target-delete-model.ts` |

### getModels

- **Signature**: `getModels(request: Models.GetModelsRequestParams, options?: RequestOptions): ApiPromise<undefined, Models.GetModelsError>`
- **Wire**: `POST /#GetModels`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `Models.GetModelsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Models.GetModelsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetModels` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetModels` | `xAmzTargetGetModelsSchema` | `src/models/xamz-target-get-models.ts` |

### updateModel

- **Signature**: `updateModel(request: Models.UpdateModelRequestParams, options?: RequestOptions): ApiPromise<undefined, Models.UpdateModelError>`
- **Wire**: `POST /#UpdateModel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `Models.UpdateModelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Models.UpdateModelRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateModel` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateModel` | `xAmzTargetUpdateModelSchema` | `src/models/xamz-target-update-model.ts` |

