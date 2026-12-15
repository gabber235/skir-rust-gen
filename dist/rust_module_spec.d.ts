import { Module } from "skir-internal";
export interface RustModuleSpec {
    readonly path: string;
    /** These child modules must be declared in this module with `pub mod`. */
    readonly childModuleNames: ReadonlySet<string>;
    /**
     * Not set if this module is only a "gateway" to modules defined in a
     * subdirectory.
     */
    readonly skirModule: Module | null;
}
/**
 * Derives the full set of Rust module specs from a list of skir modules,
 * including any intermediate "gateway" modules needed to bridge directory gaps.
 */
export declare function collectRustModuleSpecs(skirModules: readonly Module[]): readonly RustModuleSpec[];
//# sourceMappingURL=rust_module_spec.d.ts.map