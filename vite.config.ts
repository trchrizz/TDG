import { defineConfig } from "vite";
import obfuscator from "vite-plugin-javascript-obfuscator";

const probe = (label: string) => ({
  name: `probe-${label}`,
  enforce: "post" as const,
  transform(code: string, id: string) {
    if (id.endsWith("sim/rng.ts")) {
      console.log(`[PROBE ${label}]`, JSON.stringify(code.slice(0, 100)));
    }
    return null;
  },
});

export default defineConfig({
  server: { host: true },
  plugins: [
    probe("before"),
    obfuscator({
      debugger: true,
      apply: "build",
      include: ["src/sim/**"],
      exclude: ["node_modules/**", "src/render/**", "src/ui/**", "src/main.tsx"],
      options: {
        stringArray: true,
        renameGlobals: true,
        controlFlowFlattening: true,
        controlFlowFlatteningThreshold: 0.5,
        debugProtection: false,
        selfDefending: false,
        compact: true,
      },
    }),
    probe("after"),
  ],
});
