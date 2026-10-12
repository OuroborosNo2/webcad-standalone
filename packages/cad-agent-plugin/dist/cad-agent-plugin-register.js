import { r, A as a } from "./cad-agent-plugin-cad-agent-plugin-Kub9ExiT.js";
import { m, o as I, s as P } from "./cad-agent-plugin-cad-agent-plugin-Kub9ExiT.js";
const g = ["agent"];
function o(e) {
  r(), e.registerLazyPlugin({
    name: a,
    triggers: [...g],
    loader: async () => {
      const { createAgentPlugin: t } = await import("./cad-agent-plugin-cad-agent-plugin-Kub9ExiT.js").then((n) => n.c);
      return t();
    }
  });
}
export {
  a as AGENT_PLUGIN_NAME,
  g as AGENT_PLUGIN_TRIGGERS,
  m as mergeAgentI18nIntoVueI18n,
  I as openAgentPalette,
  r as registerAgentI18n,
  o as registerLazyAgentPlugin,
  P as setAgentPaletteOpener
};
