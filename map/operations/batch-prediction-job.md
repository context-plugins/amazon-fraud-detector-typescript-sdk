<!-- Generated file — do not edit; regenerated with the SDK. -->

# BatchPredictionJob — operations

Accessor: `client.batchPredictionJob` · Source: `src/resources/batch-prediction-job.ts` · 4 operations · Request and error types: namespace `BatchPredictionJob`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-fraud-detector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelBatchPredictionJob

- **Signature**: `cancelBatchPredictionJob(request: BatchPredictionJob.CancelBatchPredictionJobRequestParams, options?: RequestOptions): ApiPromise<undefined, BatchPredictionJob.CancelBatchPredictionJobError>`
- **Wire**: `POST /#CancelBatchPredictionJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `BatchPredictionJob.CancelBatchPredictionJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BatchPredictionJob.CancelBatchPredictionJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonFraudDetectorBatchPredictionJobApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonFraudDetectorBatchPredictionJobApi` | `xAmzTargetAmazonFraudDetectorBatchPredictionJobApiSchema` | `src/models/xamz-target-amazon-fraud-detector-batch-prediction-job-api.ts` |

### createBatchPredictionJob

- **Signature**: `createBatchPredictionJob(request: BatchPredictionJob.CreateBatchPredictionJobRequestParams, options?: RequestOptions): ApiPromise<undefined, BatchPredictionJob.CreateBatchPredictionJobError>`
- **Wire**: `POST /#CreateBatchPredictionJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `BatchPredictionJob.CreateBatchPredictionJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BatchPredictionJob.CreateBatchPredictionJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateBatchPredictionJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateBatchPredictionJob` | `xAmzTargetCreateBatchPredictionJobSchema` | `src/models/xamz-target-create-batch-prediction-job.ts` |

### deleteBatchPredictionJob

- **Signature**: `deleteBatchPredictionJob(request: BatchPredictionJob.DeleteBatchPredictionJobRequestParams, options?: RequestOptions): ApiPromise<undefined, BatchPredictionJob.DeleteBatchPredictionJobError>`
- **Wire**: `POST /#DeleteBatchPredictionJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `BatchPredictionJob.DeleteBatchPredictionJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BatchPredictionJob.DeleteBatchPredictionJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteBatchPredictionJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteBatchPredictionJob` | `xAmzTargetDeleteBatchPredictionJobSchema` | `src/models/xamz-target-delete-batch-prediction-job.ts` |

### getBatchPredictionJobs

- **Signature**: `getBatchPredictionJobs(request: BatchPredictionJob.GetBatchPredictionJobsRequestParams, options?: RequestOptions): ApiPromise<undefined, BatchPredictionJob.GetBatchPredictionJobsError>`
- **Wire**: `POST /#GetBatchPredictionJobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `BatchPredictionJob.GetBatchPredictionJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BatchPredictionJob.GetBatchPredictionJobsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetBatchPredictionJobs` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetBatchPredictionJobs` | `xAmzTargetGetBatchPredictionJobsSchema` | `src/models/xamz-target-get-batch-prediction-jobs.ts` |

