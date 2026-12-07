<!-- Generated file — do not edit; regenerated with the SDK. -->

# VariableApi — operations

Accessor: `client.variableApi` · Source: `src/resources/variable-api.ts` · 6 operations · Request and error types: namespace `VariableApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-fraud-detector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchCreateVariable

- **Signature**: `batchCreateVariable(request: VariableApi.BatchCreateVariableRequestParams, options?: RequestOptions): ApiPromise<undefined, VariableApi.BatchCreateVariableApiError>`
- **Wire**: `POST /#BatchCreateVariable`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `VariableApi.BatchCreateVariableApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VariableApi.BatchCreateVariableRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonFraudDetectorVariableApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonFraudDetectorVariableApi` | `xAmzTargetAmazonFraudDetectorVariableApiSchema` | `src/models/xamz-target-amazon-fraud-detector-variable-api.ts` |

### batchGetVariable

- **Signature**: `batchGetVariable(request: VariableApi.BatchGetVariableRequestParams, options?: RequestOptions): ApiPromise<undefined, VariableApi.BatchGetVariableApiError>`
- **Wire**: `POST /#BatchGetVariable`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `VariableApi.BatchGetVariableApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VariableApi.BatchGetVariableRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetBatchGetVariable` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetBatchGetVariable` | `xAmzTargetBatchGetVariableSchema` | `src/models/xamz-target-batch-get-variable.ts` |

### createVariable

- **Signature**: `createVariable(request: VariableApi.CreateVariableRequestParams, options?: RequestOptions): ApiPromise<undefined, VariableApi.CreateVariableError>`
- **Wire**: `POST /#CreateVariable`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `VariableApi.CreateVariableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VariableApi.CreateVariableRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateVariable` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateVariable` | `xAmzTargetCreateVariableSchema` | `src/models/xamz-target-create-variable.ts` |

### deleteVariable

- **Signature**: `deleteVariable(request: VariableApi.DeleteVariableRequestParams, options?: RequestOptions): ApiPromise<undefined, VariableApi.DeleteVariableError>`
- **Wire**: `POST /#DeleteVariable`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `VariableApi.DeleteVariableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VariableApi.DeleteVariableRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteVariable` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteVariable` | `xAmzTargetDeleteVariableSchema` | `src/models/xamz-target-delete-variable.ts` |

### getVariables

- **Signature**: `getVariables(request: VariableApi.GetVariablesRequestParams, options?: RequestOptions): ApiPromise<undefined, VariableApi.GetVariablesError>`
- **Wire**: `POST /#GetVariables`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `VariableApi.GetVariablesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VariableApi.GetVariablesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetVariables` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetVariables` | `xAmzTargetGetVariablesSchema` | `src/models/xamz-target-get-variables.ts` |

### updateVariable

- **Signature**: `updateVariable(request: VariableApi.UpdateVariableRequestParams, options?: RequestOptions): ApiPromise<undefined, VariableApi.UpdateVariableError>`
- **Wire**: `POST /#UpdateVariable`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `VariableApi.UpdateVariableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VariableApi.UpdateVariableRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateVariable` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateVariable` | `xAmzTargetUpdateVariableSchema` | `src/models/xamz-target-update-variable.ts` |

