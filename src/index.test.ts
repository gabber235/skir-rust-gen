import { expect } from "buckwheat";
import { describe, it } from "mocha";
import { ModuleSet } from "skir/dist/module_set.js";
import { GENERATOR } from "./index.js";

describe("rust generator", () => {
  it("output does not depend on the order of the input modules", () => {
    const moduleSet = compile({
      "item.skir": `
        struct Item {
          id: int32;
          name: string;
        }`,
      "zoo.skir": `
        import { Item } from "item.skir";
        struct ByName {
          items: [Item|name];
        }`,
      "farm/barn.skir": `
        import { Item } from "item.skir";
        struct ById {
          items: [Item|id];
        }`,
      "alpha.skir": `
        struct Alpha {}`,
    });
    const modules = [...moduleSet.modules.values()].map((r) => r.result);

    const generate = (order: typeof modules): Record<string, string> =>
      Object.fromEntries(
        GENERATOR.generateCode({
          modules: order,
          recordMap: moduleSet.recordMap,
          config: {},
        }).files.map((file) => [file.path, file.code]),
      );

    expect(generate([...modules].reverse())).toMatch(generate(modules));
  });
});

function compile(modulePathToContent: Record<string, string>): ModuleSet {
  const moduleSet = ModuleSet.compile(
    new Map(Object.entries(modulePathToContent)),
    "no-cache",
    "strict",
  );
  const [error] = moduleSet.errors;
  if (error) {
    throw new Error(error.message ?? `expected: ${error.expected}`);
  }
  return moduleSet;
}
