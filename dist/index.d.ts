import { type CodeGenerator } from "skir-internal";
import { z } from "zod";
declare const Config: z.ZodObject<{}, z.core.$strict>;
type Config = z.infer<typeof Config>;
declare class RustCodeGenerator implements CodeGenerator<Config> {
    readonly id = "skir-rust-gen";
    readonly configType: z.ZodObject<{}, z.core.$strict>;
    generateCode(input: CodeGenerator.Input<Config>): CodeGenerator.Output;
    symbols(_input: CodeGenerator.Input<Config>): CodeGenerator.SymbolProvider;
}
export declare const GENERATOR: RustCodeGenerator;
export {};
//# sourceMappingURL=index.d.ts.map