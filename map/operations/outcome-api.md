<!-- Generated file — do not edit; regenerated with the SDK. -->

# OutcomeApi — operations

Accessor: `client.outcomeApi` · Source: `src/resources/outcome-api.ts` · 3 operations · Request and error types: namespace `OutcomeApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-fraud-detector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteOutcome

- **Signature**: `deleteOutcome(request: OutcomeApi.DeleteOutcomeRequestParams, options?: RequestOptions): ApiPromise<undefined, OutcomeApi.DeleteOutcomeError>`
- **Wire**: `POST /#DeleteOutcome`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `OutcomeApi.DeleteOutcomeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OutcomeApi.DeleteOutcomeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonFraudDetectorOutcomeApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonFraudDetectorOutcomeApi` | `xAmzTargetAmazonFraudDetectorOutcomeApiSchema` | `src/models/xamz-target-amazon-fraud-detector-outcome-api.ts` |

### getOutcomes

- **Signature**: `getOutcomes(request: OutcomeApi.GetOutcomesRequestParams, options?: RequestOptions): ApiPromise<undefined, OutcomeApi.GetOutcomesError>`
- **Wire**: `POST /#GetOutcomes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `OutcomeApi.GetOutcomesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OutcomeApi.GetOutcomesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetOutcomes` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetOutcomes` | `xAmzTargetGetOutcomesSchema` | `src/models/xamz-target-get-outcomes.ts` |

### putOutcome

- **Signature**: `putOutcome(request: OutcomeApi.PutOutcomeRequestParams, options?: RequestOptions): ApiPromise<undefined, OutcomeApi.PutOutcomeError>`
- **Wire**: `POST /#PutOutcome`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `OutcomeApi.PutOutcomeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OutcomeApi.PutOutcomeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutOutcome` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutOutcome` | `xAmzTargetPutOutcomeSchema` | `src/models/xamz-target-put-outcome.ts` |

