<!-- Generated file — do not edit; regenerated with the SDK. -->

# EntityTypeApi — operations

Accessor: `client.entityTypeApi` · Source: `src/resources/entity-type-api.ts` · 3 operations · Request and error types: namespace `EntityTypeApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-fraud-detector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteEntityType

- **Signature**: `deleteEntityType(request: EntityTypeApi.DeleteEntityTypeRequestParams, options?: RequestOptions): ApiPromise<undefined, EntityTypeApi.DeleteEntityTypeError>`
- **Wire**: `POST /#DeleteEntityType`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `EntityTypeApi.DeleteEntityTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EntityTypeApi.DeleteEntityTypeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonFraudDetectorEntityTypeApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonFraudDetectorEntityTypeApi` | `xAmzTargetAmazonFraudDetectorEntityTypeApiSchema` | `src/models/xamz-target-amazon-fraud-detector-entity-type-api.ts` |

### getEntityTypes

- **Signature**: `getEntityTypes(request: EntityTypeApi.GetEntityTypesRequestParams, options?: RequestOptions): ApiPromise<undefined, EntityTypeApi.GetEntityTypesError>`
- **Wire**: `POST /#GetEntityTypes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `EntityTypeApi.GetEntityTypesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EntityTypeApi.GetEntityTypesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetEntityTypes` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetEntityTypes` | `xAmzTargetGetEntityTypesSchema` | `src/models/xamz-target-get-entity-types.ts` |

### putEntityType

- **Signature**: `putEntityType(request: EntityTypeApi.PutEntityTypeRequestParams, options?: RequestOptions): ApiPromise<undefined, EntityTypeApi.PutEntityTypeError>`
- **Wire**: `POST /#PutEntityType`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `EntityTypeApi.PutEntityTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EntityTypeApi.PutEntityTypeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutEntityType` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutEntityType` | `xAmzTargetPutEntityTypeSchema` | `src/models/xamz-target-put-entity-type.ts` |

