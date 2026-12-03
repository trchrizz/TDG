With the Vite setup, your default development server runs on port 5173 (http://localhost:5173).

Production / PWA preview (npm run preview): Defaults to port 4173 (http://localhost:4173), which is used when testing compiled builds and offline vite-plugin-pwa service workers.

Port conflicts: If 5173 is already in use, Vite automatically increments to 5174, 5175, and so on unless strictPort: true is set in vite.config.ts.

Testing on mobile: By default, Vite binds only to localhost. To test on a phone over Wi-Fi, start the server with npm run dev -- --host (or set server: { host: true } in vite.config.ts) and open http://<your-pc-local-ip>:5173. If testing an Android phone over USB, running adb reverse tcp:5173 tcp:5173 lets you open http://localhost:5173 directly on the phone—which also keeps secure-context APIs like Screen Wake Lock and Service Workers active without configuring local HTTPS.