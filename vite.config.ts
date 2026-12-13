import { defineConfig } from "vite";
import obfuscator from "vite-plugin-javascript-obfuscator";

// Fast, extensible tower-defense game.
// Headless fixed-timestep sim + Three.js render layer.
export default defineConfig({
  server: {
    host: true,
  },
  build: {
    // No .map files shipped: DevTools can't reconstruct the original sources.
    sourcemap: false,
    // Terser mangles a bit harder than the default esbuild minifier.
    minify: "terser",
    terserOptions: {
      compress: {
        // Strips all console.* calls (only one dev-warning exists in src).
        drop_console: true,
      },
    },
  },
  plugins: [
    // Selective code protection: obfuscate ONLY the game-logic modules
    // (src/sim/**). The render loop (src/render/**), HUD (src/ui/**),
    // entry point, and node_modules (Three.js etc.) stay untouched.
    //
    // Notes on how this plugin works (vite-plugin-javascript-obfuscator):
    // - It hooks Vite's `transform` stage with `enforce: "post"`, so it
    //   obfuscates each SOURCE module individually (esbuild has already
    //   stripped TS types by then), and include/exclude match source paths.
    // - Verified against this codebase: ESM import/export statements and
    //   export bindings survive obfuscation intact, so Rollup's module
    //   graph is unaffected (no tree-shaking of sim/ modules).
    // - The final minified bundle shows no `_0x*` artifacts because
    //   esbuild's minifier renames them — that's expected, not a failure.
    obfuscator({
      // Build only: dev server stays fast, debuggable, and HMR keeps working.
      apply: "build",

      // Game logic only. RegExp (not a string glob) so matching is stable
      // across Windows forward/back slashes. Add src/data/** here if you
      // also want the tower/building definition tables hidden.
      include: [/src[\\/]sim[\\/].*\.tsx?$/],

      // Explicit belt-and-braces exclusions (node_modules is also excluded
      // by the plugin's default, but we state it here for clarity).
      exclude: ["node_modules/**", "src/render/**", "src/ui/**", "src/main.tsx"],

      options: {
        // --- Enabled -----------------------------------------------------
        // Hides text/keys (tower ids, status kinds, event strings) behind
        // an encoded string array instead of leaving greppable literals.
        stringArray: true,

        // Safe for this codebase (verified): src/sim has no window/globalThis
        // access, no eval/new Function, and no reliance on function `.name`;
        // javascript-obfuscator preserves ESM export bindings, so the
        // render/UI layers keep importing these modules by name.
        renameGlobals: true,

        // Moderate control-flow flattening (0.5 instead of the maximal 1.0):
        // meaningful slowdown for reversers without tanking frame pacing
        // or pushing bundle size / parse cost too hard.
        controlFlowFlattening: true,
        controlFlowFlatteningThreshold: 0.5,

        // --- Disabled (deliberately) --------------------------------------
        // debugProtection injects recurring `debugger` statements: it lags
        // the browser for anyone with devtools open and annoys legit players.
        debugProtection: false,
        // selfDefending rewrites/formats code in ways that can break
        // strict-mode / minified Vite builds (and interacts badly with
        // stringArray reordering).
        selfDefending: false,

        // Keep the obfuscated output on one line to offset the size bloat
        // from stringArray + control-flow flattening (~+4% minified here).
        compact: true,
      },
    }),
  ],
});