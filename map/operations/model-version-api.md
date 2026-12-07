<!-- Generated file — do not edit; regenerated with the SDK. -->

# ModelVersionApi — operations

Accessor: `client.modelVersionApi` · Source: `src/resources/model-version-api.ts` · 5 operations · Request and error types: namespace `ModelVersionApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-fraud-detector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createModelVersion

- **Signature**: `createModelVersion(request: ModelVersionApi.CreateModelVersionRequestParams, options?: RequestOptions): ApiPromise<undefined, ModelVersionApi.CreateModelVersionError>`
- **Wire**: `POST /#CreateModelVersion`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `ModelVersionApi.CreateModelVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ModelVersionApi.CreateModelVersionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonFraudDetectorModelVersionApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonFraudDetectorModelVersionApi` | `xAmzTargetAmazonFraudDetectorModelVersionApiSchema` | `src/models/xamz-target-amazon-fraud-detector-model-version-api.ts` |

### deleteModelVersion

- **Signature**: `deleteModelVersion(request: ModelVersionApi.DeleteModelVersionRequestParams, options?: RequestOptions): ApiPromise<undefined, ModelVersionApi.DeleteModelVersionError>`
- **Wire**: `POST /#DeleteModelVersion`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `ModelVersionApi.DeleteModelVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ModelVersionApi.DeleteModelVersionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteModelVersion` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteModelVersion` | `xAmzTargetDeleteModelVersionSchema` | `src/models/xamz-target-delete-model-version.ts` |

### describeModelVersions

- **Signature**: `describeModelVersions(request: ModelVersionApi.DescribeModelVersionsRequestParams, options?: RequestOptions): ApiPromise<undefined, ModelVersionApi.DescribeModelVersionsError>`
- **Wire**: `POST /#DescribeModelVersions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `ModelVersionApi.DescribeModelVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ModelVersionApi.DescribeModelVersionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeModelVersions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeModelVersions` | `xAmzTargetDescribeModelVersionsSchema` | `src/models/xamz-target-describe-model-versions.ts` |

### getModelVersion

- **Signature**: `getModelVersion(request: ModelVersionApi.GetModelVersionRequestParams, options?: RequestOptions): ApiPromise<undefined, ModelVersionApi.GetModelVersionError>`
- **Wire**: `POST /#GetModelVersion`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `ModelVersionApi.GetModelVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ModelVersionApi.GetModelVersionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetModelVersion` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetModelVersion` | `xAmzTargetGetModelVersionSchema` | `src/models/xamz-target-get-model-version.ts` |

### updateModelVersion

- **Signature**: `updateModelVersion(request: ModelVersionApi.UpdateModelVersionRequestParams, options?: RequestOptions): ApiPromise<undefined, ModelVersionApi.UpdateModelVersionError>`
- **Wire**: `POST /#UpdateModelVersion`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `ModelVersionApi.UpdateModelVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ModelVersionApi.UpdateModelVersionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateModelVersion` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateModelVersion` | `xAmzTargetUpdateModelVersionSchema` | `src/models/xamz-target-update-model-version.ts` |

