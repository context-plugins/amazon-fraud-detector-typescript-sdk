import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetListElements = {
  AwsHawksNestServiceFacadeGetListElements: "AWSHawksNestServiceFacade.GetListElements",
} as const;
export type XAmzTargetGetListElements =
  | (typeof XAmzTargetGetListElements)[keyof typeof XAmzTargetGetListElements]
  | (string & {});

export const xAmzTargetGetListElementsSchema: EnumSchema<XAmzTargetGetListElements> =
  s.enumOf<XAmzTargetGetListElements>(XAmzTargetGetListElements);
