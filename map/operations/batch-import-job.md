<!-- Generated file — do not edit; regenerated with the SDK. -->

# BatchImportJob — operations

Accessor: `client.batchImportJob` · Source: `src/resources/batch-import-job.ts` · 4 operations · Request and error types: namespace `BatchImportJob`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-fraud-detector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelBatchImportJob

- **Signature**: `cancelBatchImportJob(request: BatchImportJob.CancelBatchImportJobRequestParams, options?: RequestOptions): ApiPromise<undefined, BatchImportJob.CancelBatchImportJobError>`
- **Wire**: `POST /#CancelBatchImportJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `BatchImportJob.CancelBatchImportJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BatchImportJob.CancelBatchImportJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### createBatchImportJob

- **Signature**: `createBatchImportJob(request: BatchImportJob.CreateBatchImportJobRequestParams, options?: RequestOptions): ApiPromise<undefined, BatchImportJob.CreateBatchImportJobError>`
- **Wire**: `POST /#CreateBatchImportJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `BatchImportJob.CreateBatchImportJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BatchImportJob.CreateBatchImportJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateBatchImportJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateBatchImportJob` | `xAmzTargetCreateBatchImportJobSchema` | `src/models/xamz-target-create-batch-import-job.ts` |

### deleteBatchImportJob

- **Signature**: `deleteBatchImportJob(request: BatchImportJob.DeleteBatchImportJobRequestParams, options?: RequestOptions): ApiPromise<undefined, BatchImportJob.DeleteBatchImportJobError>`
- **Wire**: `POST /#DeleteBatchImportJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `BatchImportJob.DeleteBatchImportJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BatchImportJob.DeleteBatchImportJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteBatchImportJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteBatchImportJob` | `xAmzTargetDeleteBatchImportJobSchema` | `src/models/xamz-target-delete-batch-import-job.ts` |

### getBatchImportJobs

- **Signature**: `getBatchImportJobs(request: BatchImportJob.GetBatchImportJobsRequestParams, options?: RequestOptions): ApiPromise<undefined, BatchImportJob.GetBatchImportJobsError>`
- **Wire**: `POST /#GetBatchImportJobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `BatchImportJob.GetBatchImportJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BatchImportJob.GetBatchImportJobsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetBatchImportJobs` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetBatchImportJobs` | `xAmzTargetGetBatchImportJobsSchema` | `src/models/xamz-target-get-batch-import-jobs.ts` |

