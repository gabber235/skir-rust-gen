import { convertCase, } from "skir-internal";
export class Namer {
    skirModule;
    constructor(skirModule) {
        this.skirModule = skirModule;
    }
    box = this.maybeQualify("std::boxed::", "Box");
    clone = this.maybeQualify("std::clone::", "Clone");
    copy = this.maybeQualify("std::marker::", "Copy");
    debug = this.maybeQualify("std::fmt::", "Debug");
    default = this.maybeQualify("std::default::", "Default");
    eq = this.maybeQualify("std::cmp::", "Eq");
    hash = this.maybeQualify("std::hash::", "Hash");
    option = this.maybeQualify("std::option::", "Option");
    partialEq = this.maybeQualify("std::cmp::", "PartialEq");
    string = this.maybeQualify("std::string::", "String");
    vec = this.maybeQualify("std::vec::", "Vec");
    maybeQualify(pathPrefix, name) {
        return this.skirModule?.nameToDeclaration[name]
            ? `${pathPrefix}${name}`
            : name;
    }
}
export function toRustPathPrefix(modulePath) {
    return "crate::skirout::base::".concat(modulePath
        .replace(/^@/, "external/")
        .replace(/-/g, "_")
        .replace(/\.skir$/, "")
        .replace(/\//g, "::"));
}
/** Returns the name of the Rust type for the given record. */
export function getTypeName(record) {
    return record.recordAncestors
        .map((r) => maybeEscapeUpperCasedName(r.name.text))
        .join("_");
}
/** Returns the name of the generated method descriptor function. */
export function getMethodName(method) {
    return convertCase(method.name.text, "lower_underscore").concat("_method");
}
/** Returns the name of the Rust variant generated for the given enum variant. */
export function getVariantName(record, variant) {
    return convertCase(variant.name.text, "UpperCamel").concat(doVariantNamesNeedSuffix(record.record.fields)
        ? variant.type
            ? "Wrapper"
            : "Const"
        : "");
}
function doVariantNamesNeedSuffix(variants) {
    const seenNames = new Set();
    for (const variant of variants) {
        const name = convertCase(variant.name.text, "UpperCamel");
        if (isUpperCasedKeyword(name) || seenNames.has(name)) {
            return true;
        }
        seenNames.add(name);
    }
    return false;
}
export function toStructFieldName(input) {
    return RESERVED_KEYWORDS.has(input) || GENERARATED_STRUCT_METHODS.has(input)
        ? `${input}_`
        : input;
}
export function maybeEscapeUpperCasedName(input) {
    return isUpperCasedKeyword(input) ? `${input}_` : input;
}
export function isUpperCasedKeyword(input) {
    return input === "Self";
}
const RESERVED_KEYWORDS = new Set([
    "Self",
    // Strict keywords
    "as",
    "break",
    "const",
    "continue",
    "crate",
    "else",
    "enum",
    "extern",
    "false",
    "fn",
    "for",
    "if",
    "impl",
    "in",
    "let",
    "loop",
    "match",
    "mod",
    "move",
    "mut",
    "pub",
    "ref",
    "return",
    "self",
    "static",
    "struct",
    "super",
    "trait",
    "true",
    "type",
    "unsafe",
    "use",
    "where",
    "while",
    // Reserved keywords (not yet used but reserved)
    "abstract",
    "become",
    "box",
    "do",
    "final",
    "macro",
    "override",
    "priv",
    "typeof",
    "unsized",
    "virtual",
    "yield",
    // 2018+ keywords
    "async",
    "await",
    "dyn",
    "try",
]);
const GENERARATED_STRUCT_METHODS = new Set([
    "clone",
    "default",
    "default_ref",
    "fmt",
    "serializer",
]);
//# sourceMappingURL=naming.js.map