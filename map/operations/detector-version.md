<!-- Generated file — do not edit; regenerated with the SDK. -->

# DetectorVersion — operations

Accessor: `client.detectorVersion` · Source: `src/resources/detector-version.ts` · 4 operations · Request and error types: namespace `DetectorVersion`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-fraud-detector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDetectorVersion

- **Signature**: `createDetectorVersion(request: DetectorVersion.CreateDetectorVersionRequestParams, options?: RequestOptions): ApiPromise<undefined, DetectorVersion.CreateDetectorVersionError>`
- **Wire**: `POST /#CreateDetectorVersion`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `DetectorVersion.CreateDetectorVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DetectorVersion.CreateDetectorVersionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonFraudDetectorDetectorVersionApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonFraudDetectorDetectorVersionApi` | `xAmzTargetAmazonFraudDetectorDetectorVersionApiSchema` | `src/models/xamz-target-amazon-fraud-detector-detector-version-api.ts` |

### deleteDetectorVersion

- **Signature**: `deleteDetectorVersion(request: DetectorVersion.DeleteDetectorVersionRequestParams, options?: RequestOptions): ApiPromise<undefined, DetectorVersion.DeleteDetectorVersionError>`
- **Wire**: `POST /#DeleteDetectorVersion`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `DetectorVersion.DeleteDetectorVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DetectorVersion.DeleteDetectorVersionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteDetectorVersion` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteDetectorVersion` | `xAmzTargetDeleteDetectorVersionSchema` | `src/models/xamz-target-delete-detector-version.ts` |

### getDetectorVersion

- **Signature**: `getDetectorVersion(request: DetectorVersion.GetDetectorVersionRequestParams, options?: RequestOptions): ApiPromise<undefined, DetectorVersion.GetDetectorVersionError>`
- **Wire**: `POST /#GetDetectorVersion`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `DetectorVersion.GetDetectorVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DetectorVersion.GetDetectorVersionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetDetectorVersion` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetDetectorVersion` | `xAmzTargetGetDetectorVersionSchema` | `src/models/xamz-target-get-detector-version.ts` |

### updateDetectorVersion

- **Signature**: `updateDetectorVersion(request: DetectorVersion.UpdateDetectorVersionRequestParams, options?: RequestOptions): ApiPromise<undefined, DetectorVersion.UpdateDetectorVersionError>`
- **Wire**: `POST /#UpdateDetectorVersion`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `DetectorVersion.UpdateDetectorVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DetectorVersion.UpdateDetectorVersionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateDetectorVersion` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateDetectorVersion` | `xAmzTargetUpdateDetectorVersionSchema` | `src/models/xamz-target-update-detector-version.ts` |

