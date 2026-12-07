<!-- Generated file — do not edit; regenerated with the SDK. -->

# Detectors — operations

Accessor: `client.detectors` · Source: `src/resources/detectors.ts` · 4 operations · Request and error types: namespace `Detectors`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-fraud-detector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteDetector

- **Signature**: `deleteDetector(request: Detectors.DeleteDetectorRequestParams, options?: RequestOptions): ApiPromise<undefined, Detectors.DeleteDetectorError>`
- **Wire**: `POST /#DeleteDetector`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `Detectors.DeleteDetectorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detectors.DeleteDetectorRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonFraudDetectorDetectorsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonFraudDetectorDetectorsApi` | `xAmzTargetAmazonFraudDetectorDetectorsApiSchema` | `src/models/xamz-target-amazon-fraud-detector-detectors-api.ts` |

### describeDetector

- **Signature**: `describeDetector(request: Detectors.DescribeDetectorRequestParams, options?: RequestOptions): ApiPromise<undefined, Detectors.DescribeDetectorError>`
- **Wire**: `POST /#DescribeDetector`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `Detectors.DescribeDetectorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detectors.DescribeDetectorRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeDetector` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeDetector` | `xAmzTargetDescribeDetectorSchema` | `src/models/xamz-target-describe-detector.ts` |

### getDetectors

- **Signature**: `getDetectors(request: Detectors.GetDetectorsRequestParams, options?: RequestOptions): ApiPromise<undefined, Detectors.GetDetectorsError>`
- **Wire**: `POST /#GetDetectors`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `Detectors.GetDetectorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detectors.GetDetectorsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetDetectors` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetDetectors` | `xAmzTargetGetDetectorsSchema` | `src/models/xamz-target-get-detectors.ts` |

### putDetector

- **Signature**: `putDetector(request: Detectors.PutDetectorRequestParams, options?: RequestOptions): ApiPromise<undefined, Detectors.PutDetectorError>`
- **Wire**: `POST /#PutDetector`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `Detectors.PutDetectorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detectors.PutDetectorRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutDetector` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutDetector` | `xAmzTargetPutDetectorSchema` | `src/models/xamz-target-put-detector.ts` |

