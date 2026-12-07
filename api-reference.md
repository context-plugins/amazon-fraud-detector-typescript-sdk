# Reference

> Source: [AmazonFraudDetectorClient](src/client.ts)

## BatchImportJob

> Source: [BatchImportJob](src/resources/batch-import-job.ts)

<details>
<summary><code>cancelBatchImportJob(request: BatchImportJob.CancelBatchImportJobRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BatchImportJob.CancelBatchImportJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels an in-progress batch import job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.batchImportJob.cancelBatchImportJob({
    xAmzTarget: XAmzTarget.AwsHawksNestServiceFacadeCancelBatchImportJob,
  });
} catch (err) {
  // TODO: Handle 'err' of type BatchImportJob.CancelBatchImportJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.batchImportJob
  .cancelBatchImportJob({ xAmzTarget: XAmzTarget.AwsHawksNestServiceFacadeCancelBatchImportJob })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.batchImportJob.cancelBatchImportJob(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BatchImportJob.CancelBatchImportJobError](src/resources/batch-import-job.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.batchImportJob.cancelBatchImportJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BatchImportJob.CancelBatchImportJobError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createBatchImportJob(request: BatchImportJob.CreateBatchImportJobRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BatchImportJob.CreateBatchImportJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a batch import job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.batchImportJob.createBatchImportJob({
    xAmzTarget: XAmzTargetCreateBatchImportJob.AwsHawksNestServiceFacadeCreateBatchImportJob,
  });
} catch (err) {
  // TODO: Handle 'err' of type BatchImportJob.CreateBatchImportJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.batchImportJob
  .createBatchImportJob({
    xAmzTarget: XAmzTargetCreateBatchImportJob.AwsHawksNestServiceFacadeCreateBatchImportJob,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateBatchImportJob](src/models/xamz-target-create-batch-import-job.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.batchImportJob.createBatchImportJob(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BatchImportJob.CreateBatchImportJobError](src/resources/batch-import-job.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.batchImportJob.createBatchImportJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BatchImportJob.CreateBatchImportJobError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteBatchImportJob(request: BatchImportJob.DeleteBatchImportJobRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BatchImportJob.DeleteBatchImportJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified batch import job ID record. This action does not delete the data that was batch imported.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.batchImportJob.deleteBatchImportJob({
    xAmzTarget: XAmzTargetDeleteBatchImportJob.AwsHawksNestServiceFacadeDeleteBatchImportJob,
  });
} catch (err) {
  // TODO: Handle 'err' of type BatchImportJob.DeleteBatchImportJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.batchImportJob
  .deleteBatchImportJob({
    xAmzTarget: XAmzTargetDeleteBatchImportJob.AwsHawksNestServiceFacadeDeleteBatchImportJob,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteBatchImportJob](src/models/xamz-target-delete-batch-import-job.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.batchImportJob.deleteBatchImportJob(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BatchImportJob.DeleteBatchImportJobError](src/resources/batch-import-job.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.batchImportJob.deleteBatchImportJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BatchImportJob.DeleteBatchImportJobError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getBatchImportJobs(request: BatchImportJob.GetBatchImportJobsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BatchImportJob.GetBatchImportJobsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets all batch import jobs or a specific job of the specified ID. This is a paginated API. If you provide a null maxResults, this action retrieves a maximum of 50 records per page. If you provide a maxResults, the value must be between 1 and 50. To get the next page results, provide the pagination token from the GetBatchImportJobsResponse as part of your request. A null pagination token fetches the records from the beginning.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.batchImportJob.getBatchImportJobs({
    xAmzTarget: XAmzTargetGetBatchImportJobs.AwsHawksNestServiceFacadeGetBatchImportJobs,
  });
} catch (err) {
  // TODO: Handle 'err' of type BatchImportJob.GetBatchImportJobsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.batchImportJob
  .getBatchImportJobs({
    xAmzTarget: XAmzTargetGetBatchImportJobs.AwsHawksNestServiceFacadeGetBatchImportJobs,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetBatchImportJobs](src/models/xamz-target-get-batch-import-jobs.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.batchImportJob.getBatchImportJobs(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BatchImportJob.GetBatchImportJobsError](src/resources/batch-import-job.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.batchImportJob.getBatchImportJobs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BatchImportJob.GetBatchImportJobsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## BatchPredictionJob

> Source: [BatchPredictionJob](src/resources/batch-prediction-job.ts)

<details>
<summary><code>cancelBatchPredictionJob(request: BatchPredictionJob.CancelBatchPredictionJobRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BatchPredictionJob.CancelBatchPredictionJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels the specified batch prediction job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.batchPredictionJob.cancelBatchPredictionJob({
    xAmzTarget:
      XAmzTargetAmazonFraudDetectorBatchPredictionJobApi.AwsHawksNestServiceFacadeCancelBatchPredictionJob,
  });
} catch (err) {
  // TODO: Handle 'err' of type BatchPredictionJob.CancelBatchPredictionJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.batchPredictionJob
  .cancelBatchPredictionJob({
    xAmzTarget:
      XAmzTargetAmazonFraudDetectorBatchPredictionJobApi.AwsHawksNestServiceFacadeCancelBatchPredictionJob,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonFraudDetectorBatchPredictionJobApi](src/models/xamz-target-amazon-fraud-detector-batch-prediction-job-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.batchPredictionJob.cancelBatchPredictionJob(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BatchPredictionJob.CancelBatchPredictionJobError](src/resources/batch-prediction-job.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.batchPredictionJob.cancelBatchPredictionJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BatchPredictionJob.CancelBatchPredictionJobError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createBatchPredictionJob(request: BatchPredictionJob.CreateBatchPredictionJobRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BatchPredictionJob.CreateBatchPredictionJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a batch prediction job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.batchPredictionJob.createBatchPredictionJob({
    xAmzTarget: XAmzTargetCreateBatchPredictionJob.AwsHawksNestServiceFacadeCreateBatchPredictionJob,
  });
} catch (err) {
  // TODO: Handle 'err' of type BatchPredictionJob.CreateBatchPredictionJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.batchPredictionJob
  .createBatchPredictionJob({
    xAmzTarget: XAmzTargetCreateBatchPredictionJob.AwsHawksNestServiceFacadeCreateBatchPredictionJob,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateBatchPredictionJob](src/models/xamz-target-create-batch-prediction-job.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.batchPredictionJob.createBatchPredictionJob(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BatchPredictionJob.CreateBatchPredictionJobError](src/resources/batch-prediction-job.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.batchPredictionJob.createBatchPredictionJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BatchPredictionJob.CreateBatchPredictionJobError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteBatchPredictionJob(request: BatchPredictionJob.DeleteBatchPredictionJobRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BatchPredictionJob.DeleteBatchPredictionJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a batch prediction job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.batchPredictionJob.deleteBatchPredictionJob({
    xAmzTarget: XAmzTargetDeleteBatchPredictionJob.AwsHawksNestServiceFacadeDeleteBatchPredictionJob,
  });
} catch (err) {
  // TODO: Handle 'err' of type BatchPredictionJob.DeleteBatchPredictionJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.batchPredictionJob
  .deleteBatchPredictionJob({
    xAmzTarget: XAmzTargetDeleteBatchPredictionJob.AwsHawksNestServiceFacadeDeleteBatchPredictionJob,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteBatchPredictionJob](src/models/xamz-target-delete-batch-prediction-job.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.batchPredictionJob.deleteBatchPredictionJob(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BatchPredictionJob.DeleteBatchPredictionJobError](src/resources/batch-prediction-job.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.batchPredictionJob.deleteBatchPredictionJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BatchPredictionJob.DeleteBatchPredictionJobError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getBatchPredictionJobs(request: BatchPredictionJob.GetBatchPredictionJobsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BatchPredictionJob.GetBatchPredictionJobsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets all batch prediction jobs or a specific job if you specify a job ID. This is a paginated API. If you provide a null maxResults, this action retrieves a maximum of 50 records per page. If you provide a maxResults, the value must be between 1 and 50. To get the next page results, provide the pagination token from the GetBatchPredictionJobsResponse as part of your request. A null pagination token fetches the records from the beginning.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.batchPredictionJob.getBatchPredictionJobs({
    xAmzTarget: XAmzTargetGetBatchPredictionJobs.AwsHawksNestServiceFacadeGetBatchPredictionJobs,
  });
} catch (err) {
  // TODO: Handle 'err' of type BatchPredictionJob.GetBatchPredictionJobsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.batchPredictionJob
  .getBatchPredictionJobs({
    xAmzTarget: XAmzTargetGetBatchPredictionJobs.AwsHawksNestServiceFacadeGetBatchPredictionJobs,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetBatchPredictionJobs](src/models/xamz-target-get-batch-prediction-jobs.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.batchPredictionJob.getBatchPredictionJobs(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BatchPredictionJob.GetBatchPredictionJobsError](src/resources/batch-prediction-job.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.batchPredictionJob.getBatchPredictionJobs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BatchPredictionJob.GetBatchPredictionJobsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DetectorVersion

> Source: [DetectorVersion](src/resources/detector-version.ts)

<details>
<summary><code>createDetectorVersion(request: DetectorVersion.CreateDetectorVersionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DetectorVersion.CreateDetectorVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a detector version. The detector version starts in a DRAFT status.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.detectorVersion.createDetectorVersion({
    xAmzTarget:
      XAmzTargetAmazonFraudDetectorDetectorVersionApi.AwsHawksNestServiceFacadeCreateDetectorVersion,
  });
} catch (err) {
  // TODO: Handle 'err' of type DetectorVersion.CreateDetectorVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detectorVersion
  .createDetectorVersion({
    xAmzTarget:
      XAmzTargetAmazonFraudDetectorDetectorVersionApi.AwsHawksNestServiceFacadeCreateDetectorVersion,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonFraudDetectorDetectorVersionApi](src/models/xamz-target-amazon-fraud-detector-detector-version-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detectorVersion.createDetectorVersion(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DetectorVersion.CreateDetectorVersionError](src/resources/detector-version.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detectorVersion.createDetectorVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DetectorVersion.CreateDetectorVersionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDetectorVersion(request: DetectorVersion.DeleteDetectorVersionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DetectorVersion.DeleteDetectorVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the detector version. You cannot delete detector versions that are in ACTIVE status. When you delete a detector version, Amazon Fraud Detector permanently deletes the detector and the data is no longer stored in Amazon Fraud Detector.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.detectorVersion.deleteDetectorVersion({
    xAmzTarget: XAmzTargetDeleteDetectorVersion.AwsHawksNestServiceFacadeDeleteDetectorVersion,
  });
} catch (err) {
  // TODO: Handle 'err' of type DetectorVersion.DeleteDetectorVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detectorVersion
  .deleteDetectorVersion({
    xAmzTarget: XAmzTargetDeleteDetectorVersion.AwsHawksNestServiceFacadeDeleteDetectorVersion,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteDetectorVersion](src/models/xamz-target-delete-detector-version.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detectorVersion.deleteDetectorVersion(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DetectorVersion.DeleteDetectorVersionError](src/resources/detector-version.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detectorVersion.deleteDetectorVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DetectorVersion.DeleteDetectorVersionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDetectorVersion(request: DetectorVersion.GetDetectorVersionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DetectorVersion.GetDetectorVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a particular detector version.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.detectorVersion.getDetectorVersion({
    xAmzTarget: XAmzTargetGetDetectorVersion.AwsHawksNestServiceFacadeGetDetectorVersion,
  });
} catch (err) {
  // TODO: Handle 'err' of type DetectorVersion.GetDetectorVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detectorVersion
  .getDetectorVersion({
    xAmzTarget: XAmzTargetGetDetectorVersion.AwsHawksNestServiceFacadeGetDetectorVersion,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetDetectorVersion](src/models/xamz-target-get-detector-version.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detectorVersion.getDetectorVersion(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DetectorVersion.GetDetectorVersionError](src/resources/detector-version.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detectorVersion.getDetectorVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DetectorVersion.GetDetectorVersionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDetectorVersion(request: DetectorVersion.UpdateDetectorVersionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DetectorVersion.UpdateDetectorVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a detector version. The detector version attributes that you can update include models, external model endpoints, rules, rule execution mode, and description. You can only update a DRAFT detector version.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.detectorVersion.updateDetectorVersion({
    xAmzTarget: XAmzTargetUpdateDetectorVersion.AwsHawksNestServiceFacadeUpdateDetectorVersion,
  });
} catch (err) {
  // TODO: Handle 'err' of type DetectorVersion.UpdateDetectorVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detectorVersion
  .updateDetectorVersion({
    xAmzTarget: XAmzTargetUpdateDetectorVersion.AwsHawksNestServiceFacadeUpdateDetectorVersion,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateDetectorVersion](src/models/xamz-target-update-detector-version.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detectorVersion.updateDetectorVersion(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DetectorVersion.UpdateDetectorVersionError](src/resources/detector-version.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detectorVersion.updateDetectorVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DetectorVersion.UpdateDetectorVersionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Detectors

> Source: [Detectors](src/resources/detectors.ts)

<details>
<summary><code>deleteDetector(request: Detectors.DeleteDetectorRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Detectors.DeleteDetectorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the detector. Before deleting a detector, you must first delete all detector versions and rule versions associated with the detector. When you delete a detector, Amazon Fraud Detector permanently deletes the detector and the data is no longer stored in Amazon Fraud Detector.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.detectors.deleteDetector({
    xAmzTarget: XAmzTargetAmazonFraudDetectorDetectorsApi.AwsHawksNestServiceFacadeDeleteDetector,
  });
} catch (err) {
  // TODO: Handle 'err' of type Detectors.DeleteDetectorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detectors
  .deleteDetector({
    xAmzTarget: XAmzTargetAmazonFraudDetectorDetectorsApi.AwsHawksNestServiceFacadeDeleteDetector,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonFraudDetectorDetectorsApi](src/models/xamz-target-amazon-fraud-detector-detectors-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detectors.deleteDetector(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Detectors.DeleteDetectorError](src/resources/detectors.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detectors.deleteDetector(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Detectors.DeleteDetectorError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDetector(request: Detectors.DescribeDetectorRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Detectors.DescribeDetectorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets all versions for a specified detector.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.detectors.describeDetector({
    xAmzTarget: XAmzTargetDescribeDetector.AwsHawksNestServiceFacadeDescribeDetector,
  });
} catch (err) {
  // TODO: Handle 'err' of type Detectors.DescribeDetectorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detectors
  .describeDetector({ xAmzTarget: XAmzTargetDescribeDetector.AwsHawksNestServiceFacadeDescribeDetector })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeDetector](src/models/xamz-target-describe-detector.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detectors.describeDetector(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Detectors.DescribeDetectorError](src/resources/detectors.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detectors.describeDetector(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Detectors.DescribeDetectorError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDetectors(request: Detectors.GetDetectorsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Detectors.GetDetectorsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets all detectors or a single detector if a detectorId is specified. This is a paginated API. If you provide a null maxResults, this action retrieves a maximum of 10 records per page. If you provide a maxResults, the value must be between 5 and 10. To get the next page results, provide the pagination token from the GetDetectorsResponse as part of your request. A null pagination token fetches the records from the beginning.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.detectors.getDetectors({
    xAmzTarget: XAmzTargetGetDetectors.AwsHawksNestServiceFacadeGetDetectors,
  });
} catch (err) {
  // TODO: Handle 'err' of type Detectors.GetDetectorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detectors
  .getDetectors({ xAmzTarget: XAmzTargetGetDetectors.AwsHawksNestServiceFacadeGetDetectors })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetDetectors](src/models/xamz-target-get-detectors.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detectors.getDetectors(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Detectors.GetDetectorsError](src/resources/detectors.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detectors.getDetectors(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Detectors.GetDetectorsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putDetector(request: Detectors.PutDetectorRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Detectors.PutDetectorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates a detector.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.detectors.putDetector({
    xAmzTarget: XAmzTargetPutDetector.AwsHawksNestServiceFacadePutDetector,
  });
} catch (err) {
  // TODO: Handle 'err' of type Detectors.PutDetectorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detectors
  .putDetector({ xAmzTarget: XAmzTargetPutDetector.AwsHawksNestServiceFacadePutDetector })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutDetector](src/models/xamz-target-put-detector.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detectors.putDetector(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Detectors.PutDetectorError](src/resources/detectors.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detectors.putDetector(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Detectors.PutDetectorError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## EntityTypeApi

> Source: [EntityTypeApi](src/resources/entity-type-api.ts)

<details>
<summary><code>deleteEntityType(request: EntityTypeApi.DeleteEntityTypeRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, EntityTypeApi.DeleteEntityTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an entity type. You cannot delete an entity type that is included in an event type. When you delete an entity type, Amazon Fraud Detector permanently deletes that entity type and the data is no longer stored in Amazon Fraud Detector.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.entityTypeApi.deleteEntityType({
    xAmzTarget: XAmzTargetAmazonFraudDetectorEntityTypeApi.AwsHawksNestServiceFacadeDeleteEntityType,
  });
} catch (err) {
  // TODO: Handle 'err' of type EntityTypeApi.DeleteEntityTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.entityTypeApi
  .deleteEntityType({
    xAmzTarget: XAmzTargetAmazonFraudDetectorEntityTypeApi.AwsHawksNestServiceFacadeDeleteEntityType,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonFraudDetectorEntityTypeApi](src/models/xamz-target-amazon-fraud-detector-entity-type-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.entityTypeApi.deleteEntityType(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EntityTypeApi.DeleteEntityTypeError](src/resources/entity-type-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.entityTypeApi.deleteEntityType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EntityTypeApi.DeleteEntityTypeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEntityTypes(request: EntityTypeApi.GetEntityTypesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, EntityTypeApi.GetEntityTypesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets all entity types or a specific entity type if a name is specified. This is a paginated API. If you provide a null maxResults, this action retrieves a maximum of 10 records per page. If you provide a maxResults, the value must be between 5 and 10. To get the next page results, provide the pagination token from the GetEntityTypesResponse as part of your request. A null pagination token fetches the records from the beginning.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.entityTypeApi.getEntityTypes({
    xAmzTarget: XAmzTargetGetEntityTypes.AwsHawksNestServiceFacadeGetEntityTypes,
  });
} catch (err) {
  // TODO: Handle 'err' of type EntityTypeApi.GetEntityTypesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.entityTypeApi
  .getEntityTypes({ xAmzTarget: XAmzTargetGetEntityTypes.AwsHawksNestServiceFacadeGetEntityTypes })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetEntityTypes](src/models/xamz-target-get-entity-types.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.entityTypeApi.getEntityTypes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EntityTypeApi.GetEntityTypesError](src/resources/entity-type-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.entityTypeApi.getEntityTypes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EntityTypeApi.GetEntityTypesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putEntityType(request: EntityTypeApi.PutEntityTypeRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, EntityTypeApi.PutEntityTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates an entity type. An entity represents who is performing the event. As part of a fraud prediction, you pass the entity ID to indicate the specific entity who performed the event. An entity type classifies the entity. Example classifications include customer, merchant, or account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.entityTypeApi.putEntityType({
    xAmzTarget: XAmzTargetPutEntityType.AwsHawksNestServiceFacadePutEntityType,
  });
} catch (err) {
  // TODO: Handle 'err' of type EntityTypeApi.PutEntityTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.entityTypeApi
  .putEntityType({ xAmzTarget: XAmzTargetPutEntityType.AwsHawksNestServiceFacadePutEntityType })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutEntityType](src/models/xamz-target-put-entity-type.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.entityTypeApi.putEntityType(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EntityTypeApi.PutEntityTypeError](src/resources/entity-type-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.entityTypeApi.putEntityType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EntityTypeApi.PutEntityTypeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## EventApi

> Source: [EventApi](src/resources/event-api.ts)

<details>
<summary><code>deleteEvent(request: EventApi.DeleteEventRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, EventApi.DeleteEventError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified event. When you delete an event, Amazon Fraud Detector permanently deletes that event and the event data is no longer stored in Amazon Fraud Detector. If deleteAuditHistory is True, event data is available through search for up to 30 seconds after the delete operation is completed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.eventApi.deleteEvent({
    xAmzTarget: XAmzTargetAmazonFraudDetectorEventApi.AwsHawksNestServiceFacadeDeleteEvent,
  });
} catch (err) {
  // TODO: Handle 'err' of type EventApi.DeleteEventError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventApi
  .deleteEvent({ xAmzTarget: XAmzTargetAmazonFraudDetectorEventApi.AwsHawksNestServiceFacadeDeleteEvent })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonFraudDetectorEventApi](src/models/xamz-target-amazon-fraud-detector-event-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventApi.deleteEvent(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EventApi.DeleteEventError](src/resources/event-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.eventApi.deleteEvent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EventApi.DeleteEventError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteEventsByEventType(request: EventApi.DeleteEventsByEventTypeRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, EventApi.DeleteEventsByEventTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes all events of a particular event type.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.eventApi.deleteEventsByEventType({
    xAmzTarget: XAmzTargetDeleteEventsByEventType.AwsHawksNestServiceFacadeDeleteEventsByEventType,
  });
} catch (err) {
  // TODO: Handle 'err' of type EventApi.DeleteEventsByEventTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventApi
  .deleteEventsByEventType({
    xAmzTarget: XAmzTargetDeleteEventsByEventType.AwsHawksNestServiceFacadeDeleteEventsByEventType,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteEventsByEventType](src/models/xamz-target-delete-events-by-event-type.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventApi.deleteEventsByEventType(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EventApi.DeleteEventsByEventTypeError](src/resources/event-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.eventApi.deleteEventsByEventType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EventApi.DeleteEventsByEventTypeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEvent(request: EventApi.GetEventRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, EventApi.GetEventError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves details of events stored with Amazon Fraud Detector. This action does not retrieve prediction results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.eventApi.getEvent({ xAmzTarget: XAmzTargetGetEvent.AwsHawksNestServiceFacadeGetEvent });
} catch (err) {
  // TODO: Handle 'err' of type EventApi.GetEventError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventApi
  .getEvent({ xAmzTarget: XAmzTargetGetEvent.AwsHawksNestServiceFacadeGetEvent })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetEvent](src/models/xamz-target-get-event.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventApi.getEvent(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EventApi.GetEventError](src/resources/event-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.eventApi.getEvent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EventApi.GetEventError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>sendEvent(request: EventApi.SendEventRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, EventApi.SendEventError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stores events in Amazon Fraud Detector without generating fraud predictions for those events. For example, you can use SendEvent to upload a historical dataset, which you can then later use to train a model.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.eventApi.sendEvent({ xAmzTarget: XAmzTargetSendEvent.AwsHawksNestServiceFacadeSendEvent });
} catch (err) {
  // TODO: Handle 'err' of type EventApi.SendEventError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventApi
  .sendEvent({ xAmzTarget: XAmzTargetSendEvent.AwsHawksNestServiceFacadeSendEvent })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSendEvent](src/models/xamz-target-send-event.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventApi.sendEvent(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EventApi.SendEventError](src/resources/event-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.eventApi.sendEvent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EventApi.SendEventError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## EventTypes

> Source: [EventTypes](src/resources/event-types.ts)

<details>
<summary><code>deleteEventType(request: EventTypes.DeleteEventTypeRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, EventTypes.DeleteEventTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an event type. You cannot delete an event type that is used in a detector or a model. When you delete an event type, Amazon Fraud Detector permanently deletes that event type and the data is no longer stored in Amazon Fraud Detector.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.eventTypes.deleteEventType({
    xAmzTarget: XAmzTargetAmazonFraudDetectorEventTypesApi.AwsHawksNestServiceFacadeDeleteEventType,
  });
} catch (err) {
  // TODO: Handle 'err' of type EventTypes.DeleteEventTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventTypes
  .deleteEventType({
    xAmzTarget: XAmzTargetAmazonFraudDetectorEventTypesApi.AwsHawksNestServiceFacadeDeleteEventType,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonFraudDetectorEventTypesApi](src/models/xamz-target-amazon-fraud-detector-event-types-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventTypes.deleteEventType(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EventTypes.DeleteEventTypeError](src/resources/event-types.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.eventTypes.deleteEventType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EventTypes.DeleteEventTypeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEventTypes(request: EventTypes.GetEventTypesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, EventTypes.GetEventTypesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets all event types or a specific event type if name is provided. This is a paginated API. If you provide a null maxResults, this action retrieves a maximum of 10 records per page. If you provide a maxResults, the value must be between 5 and 10. To get the next page results, provide the pagination token from the GetEventTypesResponse as part of your request. A null pagination token fetches the records from the beginning.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.eventTypes.getEventTypes({
    xAmzTarget: XAmzTargetGetEventTypes.AwsHawksNestServiceFacadeGetEventTypes,
  });
} catch (err) {
  // TODO: Handle 'err' of type EventTypes.GetEventTypesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventTypes
  .getEventTypes({ xAmzTarget: XAmzTargetGetEventTypes.AwsHawksNestServiceFacadeGetEventTypes })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetEventTypes](src/models/xamz-target-get-event-types.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventTypes.getEventTypes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EventTypes.GetEventTypesError](src/resources/event-types.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.eventTypes.getEventTypes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EventTypes.GetEventTypesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putEventType(request: EventTypes.PutEventTypeRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, EventTypes.PutEventTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates an event type. An event is a business activity that is evaluated for fraud risk. With Amazon Fraud Detector, you generate fraud predictions for events. An event type defines the structure for an event sent to Amazon Fraud Detector. This includes the variables sent as part of the event, the entity performing the event (such as a customer), and the labels that classify the event. Example event types include online payment transactions, account registrations, and authentications.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.eventTypes.putEventType({
    xAmzTarget: XAmzTargetPutEventType.AwsHawksNestServiceFacadePutEventType,
  });
} catch (err) {
  // TODO: Handle 'err' of type EventTypes.PutEventTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventTypes
  .putEventType({ xAmzTarget: XAmzTargetPutEventType.AwsHawksNestServiceFacadePutEventType })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutEventType](src/models/xamz-target-put-event-type.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventTypes.putEventType(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EventTypes.PutEventTypeError](src/resources/event-types.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.eventTypes.putEventType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EventTypes.PutEventTypeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ExternalModelApi

> Source: [ExternalModelApi](src/resources/external-model-api.ts)

<details>
<summary><code>deleteExternalModel(request: ExternalModelApi.DeleteExternalModelRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ExternalModelApi.DeleteExternalModelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a SageMaker model from Amazon Fraud Detector. You can remove an Amazon SageMaker model if it is not associated with a detector version. Removing a SageMaker model disconnects it from Amazon Fraud Detector, but the model remains available in SageMaker.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.externalModelApi.deleteExternalModel({
    xAmzTarget: XAmzTargetAmazonFraudDetectorExternalModelApi.AwsHawksNestServiceFacadeDeleteExternalModel,
  });
} catch (err) {
  // TODO: Handle 'err' of type ExternalModelApi.DeleteExternalModelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.externalModelApi
  .deleteExternalModel({
    xAmzTarget: XAmzTargetAmazonFraudDetectorExternalModelApi.AwsHawksNestServiceFacadeDeleteExternalModel,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonFraudDetectorExternalModelApi](src/models/xamz-target-amazon-fraud-detector-external-model-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.externalModelApi.deleteExternalModel(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ExternalModelApi.DeleteExternalModelError](src/resources/external-model-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.externalModelApi.deleteExternalModel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ExternalModelApi.DeleteExternalModelError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getExternalModels(request: ExternalModelApi.GetExternalModelsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ExternalModelApi.GetExternalModelsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the details for one or more Amazon SageMaker models that have been imported into the service. This is a paginated API. If you provide a null maxResults, this actions retrieves a maximum of 10 records per page. If you provide a maxResults, the value must be between 5 and 10. To get the next page results, provide the pagination token from the GetExternalModelsResult as part of your request. A null pagination token fetches the records from the beginning.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.externalModelApi.getExternalModels({
    xAmzTarget: XAmzTargetGetExternalModels.AwsHawksNestServiceFacadeGetExternalModels,
  });
} catch (err) {
  // TODO: Handle 'err' of type ExternalModelApi.GetExternalModelsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.externalModelApi
  .getExternalModels({ xAmzTarget: XAmzTargetGetExternalModels.AwsHawksNestServiceFacadeGetExternalModels })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetExternalModels](src/models/xamz-target-get-external-models.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.externalModelApi.getExternalModels(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ExternalModelApi.GetExternalModelsError](src/resources/external-model-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.externalModelApi.getExternalModels(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ExternalModelApi.GetExternalModelsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putExternalModel(request: ExternalModelApi.PutExternalModelRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ExternalModelApi.PutExternalModelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates an Amazon SageMaker model endpoint. You can also use this action to update the configuration of the model endpoint, including the IAM role and/or the mapped variables.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.externalModelApi.putExternalModel({
    xAmzTarget: XAmzTargetPutExternalModel.AwsHawksNestServiceFacadePutExternalModel,
  });
} catch (err) {
  // TODO: Handle 'err' of type ExternalModelApi.PutExternalModelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.externalModelApi
  .putExternalModel({ xAmzTarget: XAmzTargetPutExternalModel.AwsHawksNestServiceFacadePutExternalModel })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutExternalModel](src/models/xamz-target-put-external-model.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.externalModelApi.putExternalModel(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ExternalModelApi.PutExternalModelError](src/resources/external-model-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.externalModelApi.putExternalModel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ExternalModelApi.PutExternalModelError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Labels

> Source: [Labels](src/resources/labels.ts)

<details>
<summary><code>deleteLabel(request: Labels.DeleteLabelRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Labels.DeleteLabelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a label. You cannot delete labels that are included in an event type in Amazon Fraud Detector. You cannot delete a label assigned to an event ID. You must first delete the relevant event ID. When you delete a label, Amazon Fraud Detector permanently deletes that label and the data is no longer stored in Amazon Fraud Detector.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.labels.deleteLabel({
    xAmzTarget: XAmzTargetAmazonFraudDetectorLabelsApi.AwsHawksNestServiceFacadeDeleteLabel,
  });
} catch (err) {
  // TODO: Handle 'err' of type Labels.DeleteLabelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.labels
  .deleteLabel({ xAmzTarget: XAmzTargetAmazonFraudDetectorLabelsApi.AwsHawksNestServiceFacadeDeleteLabel })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonFraudDetectorLabelsApi](src/models/xamz-target-amazon-fraud-detector-labels-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.labels.deleteLabel(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Labels.DeleteLabelError](src/resources/labels.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.labels.deleteLabel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Labels.DeleteLabelError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLabels(request: Labels.GetLabelsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Labels.GetLabelsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets all labels or a specific label if name is provided. This is a paginated API. If you provide a null maxResults, this action retrieves a maximum of 50 records per page. If you provide a maxResults, the value must be between 10 and 50. To get the next page results, provide the pagination token from the GetGetLabelsResponse as part of your request. A null pagination token fetches the records from the beginning.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.labels.getLabels({ xAmzTarget: XAmzTargetGetLabels.AwsHawksNestServiceFacadeGetLabels });
} catch (err) {
  // TODO: Handle 'err' of type Labels.GetLabelsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.labels
  .getLabels({ xAmzTarget: XAmzTargetGetLabels.AwsHawksNestServiceFacadeGetLabels })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetLabels](src/models/xamz-target-get-labels.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.labels.getLabels(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Labels.GetLabelsError](src/resources/labels.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.labels.getLabels(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Labels.GetLabelsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putLabel(request: Labels.PutLabelRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Labels.PutLabelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates label. A label classifies an event as fraudulent or legitimate. Labels are associated with event types and used to train supervised machine learning models in Amazon Fraud Detector.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.labels.putLabel({ xAmzTarget: XAmzTargetPutLabel.AwsHawksNestServiceFacadePutLabel });
} catch (err) {
  // TODO: Handle 'err' of type Labels.PutLabelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.labels
  .putLabel({ xAmzTarget: XAmzTargetPutLabel.AwsHawksNestServiceFacadePutLabel })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutLabel](src/models/xamz-target-put-label.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.labels.putLabel(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Labels.PutLabelError](src/resources/labels.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.labels.putLabel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Labels.PutLabelError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## List

> Source: [List](src/resources/list.ts)

<details>
<summary><code>createList(request: List.CreateListRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, List.CreateListError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a list. List is a set of input data for a variable in your event dataset. You use the input data in a rule that's associated with your detector. For more information, see Lists.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.list.createList({
    xAmzTarget: XAmzTargetAmazonFraudDetectorListApi.AwsHawksNestServiceFacadeCreateList,
  });
} catch (err) {
  // TODO: Handle 'err' of type List.CreateListError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.list
  .createList({ xAmzTarget: XAmzTargetAmazonFraudDetectorListApi.AwsHawksNestServiceFacadeCreateList })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonFraudDetectorListApi](src/models/xamz-target-amazon-fraud-detector-list-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.list.createList(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[List.CreateListError](src/resources/list.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.list.createList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, List.CreateListError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteList(request: List.DeleteListRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, List.DeleteListError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the list, provided it is not used in a rule. When you delete a list, Amazon Fraud Detector permanently deletes that list and the elements in the list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.list.deleteList({ xAmzTarget: XAmzTargetDeleteList.AwsHawksNestServiceFacadeDeleteList });
} catch (err) {
  // TODO: Handle 'err' of type List.DeleteListError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.list
  .deleteList({ xAmzTarget: XAmzTargetDeleteList.AwsHawksNestServiceFacadeDeleteList })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteList](src/models/xamz-target-delete-list.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.list.deleteList(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[List.DeleteListError](src/resources/list.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.list.deleteList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, List.DeleteListError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateList(request: List.UpdateListRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, List.UpdateListError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.list.updateList({ xAmzTarget: XAmzTargetUpdateList.AwsHawksNestServiceFacadeUpdateList });
} catch (err) {
  // TODO: Handle 'err' of type List.UpdateListError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.list
  .updateList({ xAmzTarget: XAmzTargetUpdateList.AwsHawksNestServiceFacadeUpdateList })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateList](src/models/xamz-target-update-list.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.list.updateList(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[List.UpdateListError](src/resources/list.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.list.updateList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, List.UpdateListError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ModelVersionApi

> Source: [ModelVersionApi](src/resources/model-version-api.ts)

<details>
<summary><code>createModelVersion(request: ModelVersionApi.CreateModelVersionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ModelVersionApi.CreateModelVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a version of the model using the specified model type and model id.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.modelVersionApi.createModelVersion({
    xAmzTarget: XAmzTargetAmazonFraudDetectorModelVersionApi.AwsHawksNestServiceFacadeCreateModelVersion,
  });
} catch (err) {
  // TODO: Handle 'err' of type ModelVersionApi.CreateModelVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.modelVersionApi
  .createModelVersion({
    xAmzTarget: XAmzTargetAmazonFraudDetectorModelVersionApi.AwsHawksNestServiceFacadeCreateModelVersion,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonFraudDetectorModelVersionApi](src/models/xamz-target-amazon-fraud-detector-model-version-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.modelVersionApi.createModelVersion(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ModelVersionApi.CreateModelVersionError](src/resources/model-version-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.modelVersionApi.createModelVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ModelVersionApi.CreateModelVersionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteModelVersion(request: ModelVersionApi.DeleteModelVersionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ModelVersionApi.DeleteModelVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a model version. You can delete models and model versions in Amazon Fraud Detector, provided that they are not associated with a detector version. When you delete a model version, Amazon Fraud Detector permanently deletes that model version and the data is no longer stored in Amazon Fraud Detector.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.modelVersionApi.deleteModelVersion({
    xAmzTarget: XAmzTargetDeleteModelVersion.AwsHawksNestServiceFacadeDeleteModelVersion,
  });
} catch (err) {
  // TODO: Handle 'err' of type ModelVersionApi.DeleteModelVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.modelVersionApi
  .deleteModelVersion({
    xAmzTarget: XAmzTargetDeleteModelVersion.AwsHawksNestServiceFacadeDeleteModelVersion,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteModelVersion](src/models/xamz-target-delete-model-version.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.modelVersionApi.deleteModelVersion(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ModelVersionApi.DeleteModelVersionError](src/resources/model-version-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.modelVersionApi.deleteModelVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ModelVersionApi.DeleteModelVersionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeModelVersions(request: ModelVersionApi.DescribeModelVersionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ModelVersionApi.DescribeModelVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets all of the model versions for the specified model type or for the specified model type and model ID. You can also get details for a single, specified model version.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.modelVersionApi.describeModelVersions({
    xAmzTarget: XAmzTargetDescribeModelVersions.AwsHawksNestServiceFacadeDescribeModelVersions,
  });
} catch (err) {
  // TODO: Handle 'err' of type ModelVersionApi.DescribeModelVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.modelVersionApi
  .describeModelVersions({
    xAmzTarget: XAmzTargetDescribeModelVersions.AwsHawksNestServiceFacadeDescribeModelVersions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeModelVersions](src/models/xamz-target-describe-model-versions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.modelVersionApi.describeModelVersions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ModelVersionApi.DescribeModelVersionsError](src/resources/model-version-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.modelVersionApi.describeModelVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ModelVersionApi.DescribeModelVersionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getModelVersion(request: ModelVersionApi.GetModelVersionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ModelVersionApi.GetModelVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the details of the specified model version.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.modelVersionApi.getModelVersion({
    xAmzTarget: XAmzTargetGetModelVersion.AwsHawksNestServiceFacadeGetModelVersion,
  });
} catch (err) {
  // TODO: Handle 'err' of type ModelVersionApi.GetModelVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.modelVersionApi
  .getModelVersion({ xAmzTarget: XAmzTargetGetModelVersion.AwsHawksNestServiceFacadeGetModelVersion })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetModelVersion](src/models/xamz-target-get-model-version.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.modelVersionApi.getModelVersion(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ModelVersionApi.GetModelVersionError](src/resources/model-version-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.modelVersionApi.getModelVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ModelVersionApi.GetModelVersionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateModelVersion(request: ModelVersionApi.UpdateModelVersionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ModelVersionApi.UpdateModelVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a model version. Updating a model version retrains an existing model version using updated training data and produces a new minor version of the model. You can update the training data set location and data access role attributes using this action. This action creates and trains a new minor version of the model, for example version 1.01, 1.02, 1.03.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.modelVersionApi.updateModelVersion({
    xAmzTarget: XAmzTargetUpdateModelVersion.AwsHawksNestServiceFacadeUpdateModelVersion,
  });
} catch (err) {
  // TODO: Handle 'err' of type ModelVersionApi.UpdateModelVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.modelVersionApi
  .updateModelVersion({
    xAmzTarget: XAmzTargetUpdateModelVersion.AwsHawksNestServiceFacadeUpdateModelVersion,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateModelVersion](src/models/xamz-target-update-model-version.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.modelVersionApi.updateModelVersion(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ModelVersionApi.UpdateModelVersionError](src/resources/model-version-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.modelVersionApi.updateModelVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ModelVersionApi.UpdateModelVersionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Models

> Source: [Models](src/resources/models.ts)

<details>
<summary><code>createModel(request: Models.CreateModelRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Models.CreateModelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a model using the specified model type.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.models.createModel({
    xAmzTarget: XAmzTargetAmazonFraudDetectorModelsApi.AwsHawksNestServiceFacadeCreateModel,
  });
} catch (err) {
  // TODO: Handle 'err' of type Models.CreateModelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.models
  .createModel({ xAmzTarget: XAmzTargetAmazonFraudDetectorModelsApi.AwsHawksNestServiceFacadeCreateModel })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonFraudDetectorModelsApi](src/models/xamz-target-amazon-fraud-detector-models-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.models.createModel(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Models.CreateModelError](src/resources/models.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.models.createModel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Models.CreateModelError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteModel(request: Models.DeleteModelRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Models.DeleteModelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a model. You can delete models and model versions in Amazon Fraud Detector, provided that they are not associated with a detector version. When you delete a model, Amazon Fraud Detector permanently deletes that model and the data is no longer stored in Amazon Fraud Detector.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.models.deleteModel({ xAmzTarget: XAmzTargetDeleteModel.AwsHawksNestServiceFacadeDeleteModel });
} catch (err) {
  // TODO: Handle 'err' of type Models.DeleteModelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.models
  .deleteModel({ xAmzTarget: XAmzTargetDeleteModel.AwsHawksNestServiceFacadeDeleteModel })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteModel](src/models/xamz-target-delete-model.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.models.deleteModel(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Models.DeleteModelError](src/resources/models.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.models.deleteModel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Models.DeleteModelError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getModels(request: Models.GetModelsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Models.GetModelsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets one or more models. Gets all models for the Amazon Web Services account if no model type and no model id provided. Gets all models for the Amazon Web Services account and model type, if the model type is specified but model id is not provided. Gets a specific model if (model type, model id) tuple is specified. This is a paginated API. If you provide a null maxResults, this action retrieves a maximum of 10 records per page. If you provide a maxResults, the value must be between 1 and 10. To get the next page results, provide the pagination token from the response as part of your request. A null pagination token fetches the records from the beginning.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.models.getModels({ xAmzTarget: XAmzTargetGetModels.AwsHawksNestServiceFacadeGetModels });
} catch (err) {
  // TODO: Handle 'err' of type Models.GetModelsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.models
  .getModels({ xAmzTarget: XAmzTargetGetModels.AwsHawksNestServiceFacadeGetModels })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetModels](src/models/xamz-target-get-models.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.models.getModels(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Models.GetModelsError](src/resources/models.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.models.getModels(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Models.GetModelsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateModel(request: Models.UpdateModelRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Models.UpdateModelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates model description.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.models.updateModel({ xAmzTarget: XAmzTargetUpdateModel.AwsHawksNestServiceFacadeUpdateModel });
} catch (err) {
  // TODO: Handle 'err' of type Models.UpdateModelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.models
  .updateModel({ xAmzTarget: XAmzTargetUpdateModel.AwsHawksNestServiceFacadeUpdateModel })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateModel](src/models/xamz-target-update-model.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.models.updateModel(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Models.UpdateModelError](src/resources/models.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.models.updateModel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Models.UpdateModelError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>getDeleteEventsByEventTypeStatus(request: Operations.GetDeleteEventsByEventTypeStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetDeleteEventsByEventTypeStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the status of a DeleteEventsByEventType action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getDeleteEventsByEventTypeStatus({
    xAmzTarget:
      XAmzTargetAmazonFraudDetectorOperationsApi.AwsHawksNestServiceFacadeGetDeleteEventsByEventTypeStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetDeleteEventsByEventTypeStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getDeleteEventsByEventTypeStatus({
    xAmzTarget:
      XAmzTargetAmazonFraudDetectorOperationsApi.AwsHawksNestServiceFacadeGetDeleteEventsByEventTypeStatus,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonFraudDetectorOperationsApi](src/models/xamz-target-amazon-fraud-detector-operations-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getDeleteEventsByEventTypeStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetDeleteEventsByEventTypeStatusError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getDeleteEventsByEventTypeStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetDeleteEventsByEventTypeStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEventPredictionMetadata(request: Operations.GetEventPredictionMetadataRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetEventPredictionMetadataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets details of the past fraud predictions for the specified event ID, event type, detector ID, and detector version ID that was generated in the specified time period.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getEventPredictionMetadata({
    xAmzTarget: XAmzTargetGetEventPredictionMetadata.AwsHawksNestServiceFacadeGetEventPredictionMetadata,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetEventPredictionMetadataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getEventPredictionMetadata({
    xAmzTarget: XAmzTargetGetEventPredictionMetadata.AwsHawksNestServiceFacadeGetEventPredictionMetadata,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetEventPredictionMetadata](src/models/xamz-target-get-event-prediction-metadata.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getEventPredictionMetadata(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetEventPredictionMetadataError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getEventPredictionMetadata(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetEventPredictionMetadataError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getKmsEncryptionKey(request: Operations.GetKmsEncryptionKeyRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetKmsEncryptionKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the encryption key if a KMS key has been specified to be used to encrypt content in Amazon Fraud Detector.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getKmsEncryptionKey({
    xAmzTarget: XAmzTargetGetKmsEncryptionKey.AwsHawksNestServiceFacadeGetKmsEncryptionKey,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetKmsEncryptionKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getKmsEncryptionKey({
    xAmzTarget: XAmzTargetGetKmsEncryptionKey.AwsHawksNestServiceFacadeGetKmsEncryptionKey,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetKmsEncryptionKey](src/models/xamz-target-get-kms-encryption-key.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getKmsEncryptionKey(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetKmsEncryptionKeyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getKmsEncryptionKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetKmsEncryptionKeyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getListElements(request: Operations.GetListElementsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetListElementsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets all the elements in the specified list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getListElements({
    xAmzTarget: XAmzTargetGetListElements.AwsHawksNestServiceFacadeGetListElements,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetListElementsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getListElements({ xAmzTarget: XAmzTargetGetListElements.AwsHawksNestServiceFacadeGetListElements })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetListElements](src/models/xamz-target-get-list-elements.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getListElements(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetListElementsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getListElements(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetListElementsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getListsMetadata(request: Operations.GetListsMetadataRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetListsMetadataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the metadata of either all the lists under the account or the specified list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getListsMetadata({
    xAmzTarget: XAmzTargetGetListsMetadata.AwsHawksNestServiceFacadeGetListsMetadata,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetListsMetadataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getListsMetadata({ xAmzTarget: XAmzTargetGetListsMetadata.AwsHawksNestServiceFacadeGetListsMetadata })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetListsMetadata](src/models/xamz-target-get-lists-metadata.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getListsMetadata(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetListsMetadataError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getListsMetadata(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetListsMetadataError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEventPredictions(request: Operations.ListEventPredictionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListEventPredictionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a list of past predictions. The list can be filtered by detector ID, detector version ID, event ID, event type, or by specifying a time period. If filter is not specified, the most recent prediction is returned. For example, the following filter lists all past predictions for xyz event type - { "eventType":{ "value": "xyz" }” } This is a paginated API. If you provide a null maxResults, this action will retrieve a maximum of 10 records per page. If you provide a maxResults, the value must be between 50 and 100. To get the next page results, provide the nextToken from the response as part of your request. A null nextToken fetches the records from the beginning.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listEventPredictions({
    xAmzTarget: XAmzTargetListEventPredictions.AwsHawksNestServiceFacadeListEventPredictions,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListEventPredictionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listEventPredictions({
    xAmzTarget: XAmzTargetListEventPredictions.AwsHawksNestServiceFacadeListEventPredictions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListEventPredictions](src/models/xamz-target-list-event-predictions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listEventPredictions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListEventPredictionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listEventPredictions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListEventPredictionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putKmsEncryptionKey(request: Operations.PutKmsEncryptionKeyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PutKmsEncryptionKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Specifies the KMS key to be used to encrypt content in Amazon Fraud Detector.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.putKmsEncryptionKey({
    xAmzTarget: XAmzTargetPutKmsEncryptionKey.AwsHawksNestServiceFacadePutKmsEncryptionKey,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutKmsEncryptionKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putKmsEncryptionKey({
    xAmzTarget: XAmzTargetPutKmsEncryptionKey.AwsHawksNestServiceFacadePutKmsEncryptionKey,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutKmsEncryptionKey](src/models/xamz-target-put-kms-encryption-key.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putKmsEncryptionKey(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PutKmsEncryptionKeyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putKmsEncryptionKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PutKmsEncryptionKeyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Operations.TagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Assigns tags to a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.tagResource({
    xAmzTarget: XAmzTargetTagResource.AwsHawksNestServiceFacadeTagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .tagResource({ xAmzTarget: XAmzTargetTagResource.AwsHawksNestServiceFacadeTagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTagResource](src/models/xamz-target-tag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.tagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.TagResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.TagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Operations.UntagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes tags from a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.untagResource({
    xAmzTarget: XAmzTargetUntagResource.AwsHawksNestServiceFacadeUntagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .untagResource({ xAmzTarget: XAmzTargetUntagResource.AwsHawksNestServiceFacadeUntagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUntagResource](src/models/xamz-target-untag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.untagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UntagResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UntagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDetectorVersionMetadata(request: Operations.UpdateDetectorVersionMetadataRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateDetectorVersionMetadataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the detector version's description. You can update the metadata for any detector version (DRAFT, ACTIVE, or INACTIVE).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateDetectorVersionMetadata({
    xAmzTarget:
      XAmzTargetUpdateDetectorVersionMetadata.AwsHawksNestServiceFacadeUpdateDetectorVersionMetadata,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateDetectorVersionMetadataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateDetectorVersionMetadata({
    xAmzTarget:
      XAmzTargetUpdateDetectorVersionMetadata.AwsHawksNestServiceFacadeUpdateDetectorVersionMetadata,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateDetectorVersionMetadata](src/models/xamz-target-update-detector-version-metadata.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateDetectorVersionMetadata(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateDetectorVersionMetadataError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateDetectorVersionMetadata(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateDetectorVersionMetadataError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDetectorVersionStatus(request: Operations.UpdateDetectorVersionStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateDetectorVersionStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the detector version’s status. You can perform the following promotions or demotions using UpdateDetectorVersionStatus: DRAFT to ACTIVE, ACTIVE to INACTIVE, and INACTIVE to ACTIVE.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateDetectorVersionStatus({
    xAmzTarget: XAmzTargetUpdateDetectorVersionStatus.AwsHawksNestServiceFacadeUpdateDetectorVersionStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateDetectorVersionStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateDetectorVersionStatus({
    xAmzTarget: XAmzTargetUpdateDetectorVersionStatus.AwsHawksNestServiceFacadeUpdateDetectorVersionStatus,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateDetectorVersionStatus](src/models/xamz-target-update-detector-version-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateDetectorVersionStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateDetectorVersionStatusError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateDetectorVersionStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateDetectorVersionStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateEventLabel(request: Operations.UpdateEventLabelRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateEventLabelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the specified event with a new label.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateEventLabel({
    xAmzTarget: XAmzTargetUpdateEventLabel.AwsHawksNestServiceFacadeUpdateEventLabel,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateEventLabelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateEventLabel({ xAmzTarget: XAmzTargetUpdateEventLabel.AwsHawksNestServiceFacadeUpdateEventLabel })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateEventLabel](src/models/xamz-target-update-event-label.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateEventLabel(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateEventLabelError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateEventLabel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateEventLabelError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateModelVersionStatus(request: Operations.UpdateModelVersionStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateModelVersionStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the status of a model version. You can perform the following status updates: Change the TRAINING_IN_PROGRESS status to TRAINING_CANCELLED. Change the TRAINING_COMPLETE status to ACTIVE. Change ACTIVE to INACTIVE.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateModelVersionStatus({
    xAmzTarget: XAmzTargetUpdateModelVersionStatus.AwsHawksNestServiceFacadeUpdateModelVersionStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateModelVersionStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateModelVersionStatus({
    xAmzTarget: XAmzTargetUpdateModelVersionStatus.AwsHawksNestServiceFacadeUpdateModelVersionStatus,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateModelVersionStatus](src/models/xamz-target-update-model-version-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateModelVersionStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateModelVersionStatusError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateModelVersionStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateModelVersionStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRuleMetadata(request: Operations.UpdateRuleMetadataRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateRuleMetadataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a rule's metadata. The description attribute can be updated.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateRuleMetadata({
    xAmzTarget: XAmzTargetUpdateRuleMetadata.AwsHawksNestServiceFacadeUpdateRuleMetadata,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateRuleMetadataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateRuleMetadata({
    xAmzTarget: XAmzTargetUpdateRuleMetadata.AwsHawksNestServiceFacadeUpdateRuleMetadata,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateRuleMetadata](src/models/xamz-target-update-rule-metadata.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateRuleMetadata(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateRuleMetadataError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateRuleMetadata(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateRuleMetadataError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRuleVersion(request: Operations.UpdateRuleVersionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateRuleVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a rule version resulting in a new rule version. Updates a rule version resulting in a new rule version (version 1, 2, 3 ...).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateRuleVersion({
    xAmzTarget: XAmzTargetUpdateRuleVersion.AwsHawksNestServiceFacadeUpdateRuleVersion,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateRuleVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateRuleVersion({ xAmzTarget: XAmzTargetUpdateRuleVersion.AwsHawksNestServiceFacadeUpdateRuleVersion })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateRuleVersion](src/models/xamz-target-update-rule-version.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateRuleVersion(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateRuleVersionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateRuleVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateRuleVersionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## OutcomeApi

> Source: [OutcomeApi](src/resources/outcome-api.ts)

<details>
<summary><code>deleteOutcome(request: OutcomeApi.DeleteOutcomeRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, OutcomeApi.DeleteOutcomeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an outcome. You cannot delete an outcome that is used in a rule version. When you delete an outcome, Amazon Fraud Detector permanently deletes that outcome and the data is no longer stored in Amazon Fraud Detector.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.outcomeApi.deleteOutcome({
    xAmzTarget: XAmzTargetAmazonFraudDetectorOutcomeApi.AwsHawksNestServiceFacadeDeleteOutcome,
  });
} catch (err) {
  // TODO: Handle 'err' of type OutcomeApi.DeleteOutcomeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.outcomeApi
  .deleteOutcome({
    xAmzTarget: XAmzTargetAmazonFraudDetectorOutcomeApi.AwsHawksNestServiceFacadeDeleteOutcome,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonFraudDetectorOutcomeApi](src/models/xamz-target-amazon-fraud-detector-outcome-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.outcomeApi.deleteOutcome(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[OutcomeApi.DeleteOutcomeError](src/resources/outcome-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.outcomeApi.deleteOutcome(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, OutcomeApi.DeleteOutcomeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getOutcomes(request: OutcomeApi.GetOutcomesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, OutcomeApi.GetOutcomesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets one or more outcomes. This is a paginated API. If you provide a null maxResults, this actions retrieves a maximum of 100 records per page. If you provide a maxResults, the value must be between 50 and 100. To get the next page results, provide the pagination token from the GetOutcomesResult as part of your request. A null pagination token fetches the records from the beginning.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.outcomeApi.getOutcomes({
    xAmzTarget: XAmzTargetGetOutcomes.AwsHawksNestServiceFacadeGetOutcomes,
  });
} catch (err) {
  // TODO: Handle 'err' of type OutcomeApi.GetOutcomesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.outcomeApi
  .getOutcomes({ xAmzTarget: XAmzTargetGetOutcomes.AwsHawksNestServiceFacadeGetOutcomes })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetOutcomes](src/models/xamz-target-get-outcomes.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.outcomeApi.getOutcomes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[OutcomeApi.GetOutcomesError](src/resources/outcome-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.outcomeApi.getOutcomes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, OutcomeApi.GetOutcomesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putOutcome(request: OutcomeApi.PutOutcomeRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, OutcomeApi.PutOutcomeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates an outcome.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.outcomeApi.putOutcome({
    xAmzTarget: XAmzTargetPutOutcome.AwsHawksNestServiceFacadePutOutcome,
  });
} catch (err) {
  // TODO: Handle 'err' of type OutcomeApi.PutOutcomeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.outcomeApi
  .putOutcome({ xAmzTarget: XAmzTargetPutOutcome.AwsHawksNestServiceFacadePutOutcome })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutOutcome](src/models/xamz-target-put-outcome.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.outcomeApi.putOutcome(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[OutcomeApi.PutOutcomeError](src/resources/outcome-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.outcomeApi.putOutcome(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, OutcomeApi.PutOutcomeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Predictions

> Source: [Predictions](src/resources/predictions.ts)

<details>
<summary><code>getEventPrediction(request: Predictions.GetEventPredictionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Predictions.GetEventPredictionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Evaluates an event against a detector version. If a version ID is not provided, the detector’s (ACTIVE) version is used.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.predictions.getEventPrediction({
    xAmzTarget: XAmzTargetAmazonFraudDetectorPredictionsApi.AwsHawksNestServiceFacadeGetEventPrediction,
  });
} catch (err) {
  // TODO: Handle 'err' of type Predictions.GetEventPredictionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.predictions
  .getEventPrediction({
    xAmzTarget: XAmzTargetAmazonFraudDetectorPredictionsApi.AwsHawksNestServiceFacadeGetEventPrediction,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonFraudDetectorPredictionsApi](src/models/xamz-target-amazon-fraud-detector-predictions-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.predictions.getEventPrediction(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Predictions.GetEventPredictionError](src/resources/predictions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.predictions.getEventPrediction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Predictions.GetEventPredictionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Rules

> Source: [Rules](src/resources/rules.ts)

<details>
<summary><code>createRule(request: Rules.CreateRuleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Rules.CreateRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a rule for use with the specified detector.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rules.createRule({
    xAmzTarget: XAmzTargetAmazonFraudDetectorRulesApi.AwsHawksNestServiceFacadeCreateRule,
  });
} catch (err) {
  // TODO: Handle 'err' of type Rules.CreateRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rules
  .createRule({ xAmzTarget: XAmzTargetAmazonFraudDetectorRulesApi.AwsHawksNestServiceFacadeCreateRule })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonFraudDetectorRulesApi](src/models/xamz-target-amazon-fraud-detector-rules-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rules.createRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Rules.CreateRuleError](src/resources/rules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rules.createRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Rules.CreateRuleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRule(request: Rules.DeleteRuleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Rules.DeleteRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the rule. You cannot delete a rule if it is used by an ACTIVE or INACTIVE detector version. When you delete a rule, Amazon Fraud Detector permanently deletes that rule and the data is no longer stored in Amazon Fraud Detector.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rules.deleteRule({ xAmzTarget: XAmzTargetDeleteRule.AwsHawksNestServiceFacadeDeleteRule });
} catch (err) {
  // TODO: Handle 'err' of type Rules.DeleteRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rules
  .deleteRule({ xAmzTarget: XAmzTargetDeleteRule.AwsHawksNestServiceFacadeDeleteRule })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteRule](src/models/xamz-target-delete-rule.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rules.deleteRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Rules.DeleteRuleError](src/resources/rules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rules.deleteRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Rules.DeleteRuleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRules(request: Rules.GetRulesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Rules.GetRulesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get all rules for a detector (paginated) if ruleId and ruleVersion are not specified. Gets all rules for the detector and the ruleId if present (paginated). Gets a specific rule if both the ruleId and the ruleVersion are specified. This is a paginated API. Providing null maxResults results in retrieving maximum of 100 records per page. If you provide maxResults the value must be between 50 and 100. To get the next page result, a provide a pagination token from GetRulesResult as part of your request. Null pagination token fetches the records from the beginning.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rules.getRules({ xAmzTarget: XAmzTargetGetRules.AwsHawksNestServiceFacadeGetRules });
} catch (err) {
  // TODO: Handle 'err' of type Rules.GetRulesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rules
  .getRules({ xAmzTarget: XAmzTargetGetRules.AwsHawksNestServiceFacadeGetRules })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetRules](src/models/xamz-target-get-rules.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rules.getRules(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Rules.GetRulesError](src/resources/rules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rules.getRules(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Rules.GetRulesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Tags.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all tags associated with the resource. This is a paginated API. To get the next page results, provide the pagination token from the response as part of your request. A null pagination token fetches the records from the beginning.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tags.listTagsForResource({
    xAmzTarget: XAmzTargetAmazonFraudDetectorTagsApi.AwsHawksNestServiceFacadeListTagsForResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .listTagsForResource({
    xAmzTarget: XAmzTargetAmazonFraudDetectorTagsApi.AwsHawksNestServiceFacadeListTagsForResource,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonFraudDetectorTagsApi](src/models/xamz-target-amazon-fraud-detector-tags-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tags.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource2(request: Tags.TagResource2Request, options?: RequestOptions): ApiPromise&lt;undefined, Tags.TagResource2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Assigns tags to a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tags.tagResource2({ xAmzTarget: XAmzTargetTagResource.AwsHawksNestServiceFacadeTagResource });
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResource2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .tagResource2({ xAmzTarget: XAmzTargetTagResource.AwsHawksNestServiceFacadeTagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTagResource](src/models/xamz-target-tag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tags.TagResource2Error](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tags.TagResource2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## VariableApi

> Source: [VariableApi](src/resources/variable-api.ts)

<details>
<summary><code>batchCreateVariable(request: VariableApi.BatchCreateVariableRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, VariableApi.BatchCreateVariableApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a batch of variables.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.variableApi.batchCreateVariable({
    xAmzTarget: XAmzTargetAmazonFraudDetectorVariableApi.AwsHawksNestServiceFacadeBatchCreateVariable,
  });
} catch (err) {
  // TODO: Handle 'err' of type VariableApi.BatchCreateVariableApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.variableApi
  .batchCreateVariable({
    xAmzTarget: XAmzTargetAmazonFraudDetectorVariableApi.AwsHawksNestServiceFacadeBatchCreateVariable,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonFraudDetectorVariableApi](src/models/xamz-target-amazon-fraud-detector-variable-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.variableApi.batchCreateVariable(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[VariableApi.BatchCreateVariableApiError](src/resources/variable-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.variableApi.batchCreateVariable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, VariableApi.BatchCreateVariableApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchGetVariable(request: VariableApi.BatchGetVariableRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, VariableApi.BatchGetVariableApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a batch of variables.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.variableApi.batchGetVariable({
    xAmzTarget: XAmzTargetBatchGetVariable.AwsHawksNestServiceFacadeBatchGetVariable,
  });
} catch (err) {
  // TODO: Handle 'err' of type VariableApi.BatchGetVariableApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.variableApi
  .batchGetVariable({ xAmzTarget: XAmzTargetBatchGetVariable.AwsHawksNestServiceFacadeBatchGetVariable })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetBatchGetVariable](src/models/xamz-target-batch-get-variable.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.variableApi.batchGetVariable(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[VariableApi.BatchGetVariableApiError](src/resources/variable-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.variableApi.batchGetVariable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, VariableApi.BatchGetVariableApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createVariable(request: VariableApi.CreateVariableRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, VariableApi.CreateVariableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a variable.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.variableApi.createVariable({
    xAmzTarget: XAmzTargetCreateVariable.AwsHawksNestServiceFacadeCreateVariable,
  });
} catch (err) {
  // TODO: Handle 'err' of type VariableApi.CreateVariableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.variableApi
  .createVariable({ xAmzTarget: XAmzTargetCreateVariable.AwsHawksNestServiceFacadeCreateVariable })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateVariable](src/models/xamz-target-create-variable.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.variableApi.createVariable(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[VariableApi.CreateVariableError](src/resources/variable-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.variableApi.createVariable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, VariableApi.CreateVariableError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteVariable(request: VariableApi.DeleteVariableRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, VariableApi.DeleteVariableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a variable. You can't delete variables that are included in an event type in Amazon Fraud Detector. Amazon Fraud Detector automatically deletes model output variables and SageMaker model output variables when you delete the model. You can't delete these variables manually. When you delete a variable, Amazon Fraud Detector permanently deletes that variable and the data is no longer stored in Amazon Fraud Detector.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.variableApi.deleteVariable({
    xAmzTarget: XAmzTargetDeleteVariable.AwsHawksNestServiceFacadeDeleteVariable,
  });
} catch (err) {
  // TODO: Handle 'err' of type VariableApi.DeleteVariableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.variableApi
  .deleteVariable({ xAmzTarget: XAmzTargetDeleteVariable.AwsHawksNestServiceFacadeDeleteVariable })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteVariable](src/models/xamz-target-delete-variable.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.variableApi.deleteVariable(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[VariableApi.DeleteVariableError](src/resources/variable-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.variableApi.deleteVariable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, VariableApi.DeleteVariableError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getVariables(request: VariableApi.GetVariablesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, VariableApi.GetVariablesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets all of the variables or the specific variable. This is a paginated API. Providing null maxSizePerPage results in retrieving maximum of 100 records per page. If you provide maxSizePerPage the value must be between 50 and 100. To get the next page result, a provide a pagination token from GetVariablesResult as part of your request. Null pagination token fetches the records from the beginning.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.variableApi.getVariables({
    xAmzTarget: XAmzTargetGetVariables.AwsHawksNestServiceFacadeGetVariables,
  });
} catch (err) {
  // TODO: Handle 'err' of type VariableApi.GetVariablesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.variableApi
  .getVariables({ xAmzTarget: XAmzTargetGetVariables.AwsHawksNestServiceFacadeGetVariables })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetVariables](src/models/xamz-target-get-variables.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.variableApi.getVariables(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[VariableApi.GetVariablesError](src/resources/variable-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.variableApi.getVariables(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, VariableApi.GetVariablesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateVariable(request: VariableApi.UpdateVariableRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, VariableApi.UpdateVariableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a variable.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.variableApi.updateVariable({
    xAmzTarget: XAmzTargetUpdateVariable.AwsHawksNestServiceFacadeUpdateVariable,
  });
} catch (err) {
  // TODO: Handle 'err' of type VariableApi.UpdateVariableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.variableApi
  .updateVariable({ xAmzTarget: XAmzTargetUpdateVariable.AwsHawksNestServiceFacadeUpdateVariable })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateVariable](src/models/xamz-target-update-variable.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.variableApi.updateVariable(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[VariableApi.UpdateVariableError](src/resources/variable-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.variableApi.updateVariable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, VariableApi.UpdateVariableError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFraudDetectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

