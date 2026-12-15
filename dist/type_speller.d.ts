import type { RecordKey, RecordLocation, ResolvedType } from "skir-internal";
import { Namer } from "./naming.js";
/**
 * Transforms a type found in a `.skir` file into a Rust type.
 */
export declare class TypeSpeller {
    readonly recordMap: ReadonlyMap<RecordKey, RecordLocation>;
    readonly namer: Namer;
    constructor(recordMap: ReadonlyMap<RecordKey, RecordLocation>, namer: Namer);
    getRustType(type: ResolvedType, fieldRecursivity?: false | "soft" | "via-optional" | "hard"): string;
    getDefaultExpr(type: ResolvedType): string;
    getTypeName(recordKey: RecordKey): string;
    getSerializerExpression(type: ResolvedType, context: "init" | null, fieldRecursivity?: false | "soft" | "via-optional" | "hard"): string;
}
export declare function skirDefaultIsRustDefault(type: ResolvedType): boolean;
//# sourceMappingURL=type_speller.d.ts.map