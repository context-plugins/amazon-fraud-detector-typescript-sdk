<!-- Generated file — do not edit; regenerated with the SDK. -->

# Rules — operations

Accessor: `client.rules` · Source: `src/resources/rules.ts` · 3 operations · Request and error types: namespace `Rules`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-fraud-detector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createRule

- **Signature**: `createRule(request: Rules.CreateRuleRequestParams, options?: RequestOptions): ApiPromise<undefined, Rules.CreateRuleError>`
- **Wire**: `POST /#CreateRule`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `Rules.CreateRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Rules.CreateRuleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonFraudDetectorRulesApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonFraudDetectorRulesApi` | `xAmzTargetAmazonFraudDetectorRulesApiSchema` | `src/models/xamz-target-amazon-fraud-detector-rules-api.ts` |

### deleteRule

- **Signature**: `deleteRule(request: Rules.DeleteRuleRequestParams, options?: RequestOptions): ApiPromise<undefined, Rules.DeleteRuleError>`
- **Wire**: `POST /#DeleteRule`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `Rules.DeleteRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Rules.DeleteRuleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteRule` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteRule` | `xAmzTargetDeleteRuleSchema` | `src/models/xamz-target-delete-rule.ts` |

### getRules

- **Signature**: `getRules(request: Rules.GetRulesRequestParams, options?: RequestOptions): ApiPromise<undefined, Rules.GetRulesError>`
- **Wire**: `POST /#GetRules`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFraudDetectorError` with `kind: "api"`, an instance of `Rules.GetRulesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Rules.GetRulesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetRules` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetRules` | `xAmzTargetGetRulesSchema` | `src/models/xamz-target-get-rules.ts` |

