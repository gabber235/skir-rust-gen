import { FieldPath, Module, PrimitiveType, Record, ResolvedRecordRef } from "skir-internal";
import { TypeSpeller } from "./type_speller.js";
export interface KeySpec {
    /** For example "Item_byId". */
    readonly rustSpecName: string;
    /** For example "i32", "Weekday_kind". */
    readonly rustKeyType: string;
    /** For example "item.id". */
    readonly rustKeyExpr: string;
    /** For example "id" or "sub_item.weekday.kind". */
    readonly keyExtractor: string;
    readonly lookupImpl: "CopyLookup" | "BorrowLookup";
}
export declare class KeyedArrayContext {
    constructor(skirModules: readonly Module[]);
    getKeySpecsForItemStruct(struct: Record, typeSpeller: TypeSpeller): readonly KeySpec[];
    isEnumUsedAsKey(enumType: Record): boolean;
    private readonly recordKeyToKeyMap;
    private readonly enumsUsedAsKeys;
}
export declare function keyTypeIsSupported(keyType: PrimitiveType | ResolvedRecordRef): boolean;
export declare function getRustKeySpecSuffix(fieldPath: FieldPath): string;
//# sourceMappingURL=keyed_array_context.d.ts.map