import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "年夜饭菜单";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "new_year_menu",
    description: "年夜饭菜单：按参数返回家庭节庆筹备方案。",
    parameters: {"people":{"type":"number","description":"人数，默认6"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const people = Number(a.people) || 6;
  const menu = ["凉菜：白切鸡+拍黄瓜", "热菜：红烧鱼（年年有余）+糖醋排骨+清炒时蔬", "汤：玉米排骨汤", "主食：饺子/年糕", "甜品：汤圆/水果"];
  return { output: { people, menu, note: "年夜饭讲究吉利：鱼（有余）、鸡（大吉）、年糕（高升）、饺子（交子）；荤素搭配。" } };
})(args),
  }));
}

export { apply, inject, name };
