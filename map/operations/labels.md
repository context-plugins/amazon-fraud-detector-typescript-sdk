<!-- Generated file — do not edit; regenerated with the SDK. -->

# Labels — operations

Accessor: `client.labels` · Source: `src/resources/labels.ts` · 3 operations · Request and error types: namespace `Labels`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-fraud-detector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteLabel

- **Signature**: `deleteLabel(request: Labels.DeleteLabelRequestParams, options?: RequestOptions): ApiPromise<undefined, Labels.DeleteLabelError>`
- **Wire**: `POST /#DeleteLabel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `Labels.DeleteLabelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Labels.DeleteLabelRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonFraudDetectorLabelsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonFraudDetectorLabelsApi` | `xAmzTargetAmazonFraudDetectorLabelsApiSchema` | `src/models/xamz-target-amazon-fraud-detector-labels-api.ts` |

### getLabels

- **Signature**: `getLabels(request: Labels.GetLabelsRequestParams, options?: RequestOptions): ApiPromise<undefined, Labels.GetLabelsError>`
- **Wire**: `POST /#GetLabels`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `Labels.GetLabelsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Labels.GetLabelsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetLabels` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetLabels` | `xAmzTargetGetLabelsSchema` | `src/models/xamz-target-get-labels.ts` |

### putLabel

- **Signature**: `putLabel(request: Labels.PutLabelRequestParams, options?: RequestOptions): ApiPromise<undefined, Labels.PutLabelError>`
- **Wire**: `POST /#PutLabel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `Labels.PutLabelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Labels.PutLabelRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutLabel` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutLabel` | `xAmzTargetPutLabelSchema` | `src/models/xamz-target-put-label.ts` |

