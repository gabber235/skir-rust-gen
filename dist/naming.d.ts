import { type Field, type Method, Module, type RecordLocation } from "skir-internal";
export declare class Namer {
    readonly skirModule: Module | null;
    constructor(skirModule: Module | null);
    readonly box: string;
    readonly clone: string;
    readonly copy: string;
    readonly debug: string;
    readonly default: string;
    readonly eq: string;
    readonly hash: string;
    readonly option: string;
    readonly partialEq: string;
    readonly string: string;
    readonly vec: string;
    private maybeQualify;
}
export declare function toRustPathPrefix(modulePath: string): string;
/** Returns the name of the Rust type for the given record. */
export declare function getTypeName(record: RecordLocation): string;
/** Returns the name of the generated method descriptor function. */
export declare function getMethodName(method: Method): string;
/** Returns the name of the Rust variant generated for the given enum variant. */
export declare function getVariantName(record: RecordLocation, variant: Field): string;
export declare function toStructFieldName(input: string): string;
export declare function maybeEscapeUpperCasedName(input: string): string;
export declare function isUpperCasedKeyword(input: string): boolean;
//# sourceMappingURL=naming.d.ts.map