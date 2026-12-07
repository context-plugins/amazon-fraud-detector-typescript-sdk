import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { batchImportSchema, type BatchImport } from "./batch-import.js";

export type GetBatchImportJobsResult = {
  /** An array containing the details of each batch import job. */
  batchImports?: BatchImport[];
  /** The next token for the subsequent resquest. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBatchImportJobsResultSchema: Schema<GetBatchImportJobsResult> =
  s.object<GetBatchImportJobsResult>(
    {
      batchImports: s.optional(s.array(s.lazy(() => batchImportSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
