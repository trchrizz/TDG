import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import obfuscator from "vite-plugin-javascript-obfuscator";
import license from "rollup-plugin-license";

// Fast, extensible tower-defense game.
// Headless fixed-timestep sim + Three.js render layer.

// Third-party license notices (MIT/OFL compliance).
// Canonical copy: public/third-party-licenses.txt — the Vite dev server
// serves it at /third-party-licenses.txt, and every build copies public/
// into dist/ (linked from the in-game Privacy modal, Section 7).
// Because Vite copies publicDir BEFORE rollup hooks run, a file written
// into public/ during the build only lands in dist/ on the NEXT build —
// so the hook below also copies it into the current dist/. A third copy is
// archived in Legal/ for the repo.
const LICENSE_OUTPUT = path.join(__dirname, "public", "third-party-licenses.txt");
const DIST_LICENSES = path.join(__dirname, "dist", "third-party-licenses.txt");
const LEGAL_ARCHIVE = path.join(__dirname, "Legal", "third-party-licenses.txt");
const ROBOTO_OFL = path.join(__dirname, "public", "fonts", "Roboto", "OFL.txt");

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

    // --- Third-party license notices (MIT/Apache/OFL compliance) ----------
    // Scans every package actually bundled into the website (Three.js,
    // Preact, Zustand + transitive deps) and writes their full license texts
    // to dist/third-party-licenses.txt on every `npm run build`. The Roboto
    // variable fonts are NOT npm modules, so their SIL OFL 1.1 text is
    // appended manually from public/fonts/Roboto/OFL.txt.
    license({
      thirdParty: {
        includePrivate: false,
        output: {
          file: LICENSE_OUTPUT,
          template(dependencies: Array<{ text(): string }>) {
            const thick = "=".repeat(70);
            const thin = "-".repeat(70);
            const ofl = fs.readFileSync(ROBOTO_OFL, "utf-8").trim();
            const header = [
              thick,
              "TDG - Third-Party Software Notices",
              thick,
              "Generated automatically at build time (rollup-plugin-license).",
              "Lists every open-source package bundled into this website,",
              "together with its full license text.",
              "",
            ].join("\n");
            const blocks = dependencies.map((d) => d.text()).join(`\n\n${thin}\n\n`);
            const roboto = [
              thin,
              "",
              "Name: Roboto (variable fonts, Google Fonts)",
              "License: SIL Open Font License 1.1",
              "Description: Font family used for the game UI. Self-hosted from",
              "this project (no external font CDN).",
              "Homepage: https://fonts.google.com/specimen/Roboto",
              "License Text:",
              "===",
              "",
              ofl,
            ].join("\n");
            return `${header}\n${blocks}\n\n${roboto}\n`;
          },
        },
      },
    }),

    // Archive the generated notices and make sure they land in the current
    // dist/ (the publicDir→dist copy happens before rollup hooks run, so a
    // file generated into public/ during this build would otherwise only
    // reach dist/ on the next build).
    {
      name: "archive-licenses-to-legal",
      closeBundle() {
        if (fs.existsSync(LICENSE_OUTPUT)) {
          fs.copyFileSync(LICENSE_OUTPUT, LEGAL_ARCHIVE);
          fs.copyFileSync(LICENSE_OUTPUT, DIST_LICENSES);
        }
      },
    },
  ],
});