<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 15 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-fraud-detector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getDeleteEventsByEventTypeStatus

- **Signature**: `getDeleteEventsByEventTypeStatus(request: Operations.GetDeleteEventsByEventTypeStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetDeleteEventsByEventTypeStatusError>`
- **Wire**: `POST /#GetDeleteEventsByEventTypeStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `Operations.GetDeleteEventsByEventTypeStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetDeleteEventsByEventTypeStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonFraudDetectorOperationsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonFraudDetectorOperationsApi` | `xAmzTargetAmazonFraudDetectorOperationsApiSchema` | `src/models/xamz-target-amazon-fraud-detector-operations-api.ts` |

### getEventPredictionMetadata

- **Signature**: `getEventPredictionMetadata(request: Operations.GetEventPredictionMetadataRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetEventPredictionMetadataError>`
- **Wire**: `POST /#GetEventPredictionMetadata`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `Operations.GetEventPredictionMetadataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetEventPredictionMetadataRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetEventPredictionMetadata` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetEventPredictionMetadata` | `xAmzTargetGetEventPredictionMetadataSchema` | `src/models/xamz-target-get-event-prediction-metadata.ts` |

### getKmsEncryptionKey

- **Signature**: `getKmsEncryptionKey(request: Operations.GetKmsEncryptionKeyRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetKmsEncryptionKeyError>`
- **Wire**: `POST /#GetKMSEncryptionKey`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `Operations.GetKmsEncryptionKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetKmsEncryptionKeyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetKmsEncryptionKey` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetKmsEncryptionKey` | `xAmzTargetGetKmsEncryptionKeySchema` | `src/models/xamz-target-get-kms-encryption-key.ts` |

### getListElements

- **Signature**: `getListElements(request: Operations.GetListElementsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetListElementsError>`
- **Wire**: `POST /#GetListElements`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `Operations.GetListElementsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetListElementsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetListElements` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetListElements` | `xAmzTargetGetListElementsSchema` | `src/models/xamz-target-get-list-elements.ts` |

### getListsMetadata

- **Signature**: `getListsMetadata(request: Operations.GetListsMetadataRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetListsMetadataError>`
- **Wire**: `POST /#GetListsMetadata`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `Operations.GetListsMetadataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetListsMetadataRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetListsMetadata` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetListsMetadata` | `xAmzTargetGetListsMetadataSchema` | `src/models/xamz-target-get-lists-metadata.ts` |

### listEventPredictions

- **Signature**: `listEventPredictions(request: Operations.ListEventPredictionsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListEventPredictionsError>`
- **Wire**: `POST /#ListEventPredictions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `Operations.ListEventPredictionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListEventPredictionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListEventPredictions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListEventPredictions` | `xAmzTargetListEventPredictionsSchema` | `src/models/xamz-target-list-event-predictions.ts` |

### putKmsEncryptionKey

- **Signature**: `putKmsEncryptionKey(request: Operations.PutKmsEncryptionKeyRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.PutKmsEncryptionKeyError>`
- **Wire**: `POST /#PutKMSEncryptionKey`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `Operations.PutKmsEncryptionKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutKmsEncryptionKeyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutKmsEncryptionKey` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutKmsEncryptionKey` | `xAmzTargetPutKmsEncryptionKeySchema` | `src/models/xamz-target-put-kms-encryption-key.ts` |

### tagResource

- **Signature**: `tagResource(request: Operations.TagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.TagResourceError>`
- **Wire**: `POST /#TagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `Operations.TagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.TagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTagResource` | `xAmzTargetTagResourceSchema` | `src/models/xamz-target-tag-resource.ts` |

### untagResource

- **Signature**: `untagResource(request: Operations.UntagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UntagResourceError>`
- **Wire**: `POST /#UntagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `Operations.UntagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UntagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUntagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUntagResource` | `xAmzTargetUntagResourceSchema` | `src/models/xamz-target-untag-resource.ts` |

### updateDetectorVersionMetadata

- **Signature**: `updateDetectorVersionMetadata(request: Operations.UpdateDetectorVersionMetadataRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateDetectorVersionMetadataError>`
- **Wire**: `POST /#UpdateDetectorVersionMetadata`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `Operations.UpdateDetectorVersionMetadataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateDetectorVersionMetadataRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateDetectorVersionMetadata` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateDetectorVersionMetadata` | `xAmzTargetUpdateDetectorVersionMetadataSchema` | `src/models/xamz-target-update-detector-version-metadata.ts` |

### updateDetectorVersionStatus

- **Signature**: `updateDetectorVersionStatus(request: Operations.UpdateDetectorVersionStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateDetectorVersionStatusError>`
- **Wire**: `POST /#UpdateDetectorVersionStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `Operations.UpdateDetectorVersionStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateDetectorVersionStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateDetectorVersionStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateDetectorVersionStatus` | `xAmzTargetUpdateDetectorVersionStatusSchema` | `src/models/xamz-target-update-detector-version-status.ts` |

### updateEventLabel

- **Signature**: `updateEventLabel(request: Operations.UpdateEventLabelRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateEventLabelError>`
- **Wire**: `POST /#UpdateEventLabel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `Operations.UpdateEventLabelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateEventLabelRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateEventLabel` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateEventLabel` | `xAmzTargetUpdateEventLabelSchema` | `src/models/xamz-target-update-event-label.ts` |

### updateModelVersionStatus

- **Signature**: `updateModelVersionStatus(request: Operations.UpdateModelVersionStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateModelVersionStatusError>`
- **Wire**: `POST /#UpdateModelVersionStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `Operations.UpdateModelVersionStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateModelVersionStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateModelVersionStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateModelVersionStatus` | `xAmzTargetUpdateModelVersionStatusSchema` | `src/models/xamz-target-update-model-version-status.ts` |

### updateRuleMetadata

- **Signature**: `updateRuleMetadata(request: Operations.UpdateRuleMetadataRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateRuleMetadataError>`
- **Wire**: `POST /#UpdateRuleMetadata`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `Operations.UpdateRuleMetadataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateRuleMetadataRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateRuleMetadata` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateRuleMetadata` | `xAmzTargetUpdateRuleMetadataSchema` | `src/models/xamz-target-update-rule-metadata.ts` |

### updateRuleVersion

- **Signature**: `updateRuleVersion(request: Operations.UpdateRuleVersionRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateRuleVersionError>`
- **Wire**: `POST /#UpdateRuleVersion`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `Operations.UpdateRuleVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateRuleVersionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateRuleVersion` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateRuleVersion` | `xAmzTargetUpdateRuleVersionSchema` | `src/models/xamz-target-update-rule-version.ts` |

