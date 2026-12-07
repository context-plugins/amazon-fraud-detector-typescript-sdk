<!-- Generated file — do not edit; regenerated with the SDK. -->

# Predictions — operations

Accessor: `client.predictions` · Source: `src/resources/predictions.ts` · 1 operation · Request and error types: namespace `Predictions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-fraud-detector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getEventPrediction

- **Signature**: `getEventPrediction(request: Predictions.GetEventPredictionRequestParams, options?: RequestOptions): ApiPromise<undefined, Predictions.GetEventPredictionError>`
- **Wire**: `POST /#GetEventPrediction`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `Predictions.GetEventPredictionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Predictions.GetEventPredictionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonFraudDetectorPredictionsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonFraudDetectorPredictionsApi` | `xAmzTargetAmazonFraudDetectorPredictionsApiSchema` | `src/models/xamz-target-amazon-fraud-detector-predictions-api.ts` |

