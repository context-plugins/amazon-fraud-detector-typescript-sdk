<!-- Generated file — do not edit; regenerated with the SDK. -->

# ExternalModelApi — operations

Accessor: `client.externalModelApi` · Source: `src/resources/external-model-api.ts` · 3 operations · Request and error types: namespace `ExternalModelApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-fraud-detector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteExternalModel

- **Signature**: `deleteExternalModel(request: ExternalModelApi.DeleteExternalModelRequestParams, options?: RequestOptions): ApiPromise<undefined, ExternalModelApi.DeleteExternalModelError>`
- **Wire**: `POST /#DeleteExternalModel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `ExternalModelApi.DeleteExternalModelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ExternalModelApi.DeleteExternalModelRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonFraudDetectorExternalModelApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonFraudDetectorExternalModelApi` | `xAmzTargetAmazonFraudDetectorExternalModelApiSchema` | `src/models/xamz-target-amazon-fraud-detector-external-model-api.ts` |

### getExternalModels

- **Signature**: `getExternalModels(request: ExternalModelApi.GetExternalModelsRequestParams, options?: RequestOptions): ApiPromise<undefined, ExternalModelApi.GetExternalModelsError>`
- **Wire**: `POST /#GetExternalModels`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `ExternalModelApi.GetExternalModelsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ExternalModelApi.GetExternalModelsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetExternalModels` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetExternalModels` | `xAmzTargetGetExternalModelsSchema` | `src/models/xamz-target-get-external-models.ts` |

### putExternalModel

- **Signature**: `putExternalModel(request: ExternalModelApi.PutExternalModelRequestParams, options?: RequestOptions): ApiPromise<undefined, ExternalModelApi.PutExternalModelError>`
- **Wire**: `POST /#PutExternalModel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `ExternalModelApi.PutExternalModelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ExternalModelApi.PutExternalModelRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutExternalModel` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutExternalModel` | `xAmzTargetPutExternalModelSchema` | `src/models/xamz-target-put-external-model.ts` |

