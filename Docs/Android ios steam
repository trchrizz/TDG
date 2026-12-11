To wrap your Vite + Preact + Three.js game for mobile, Capacitor (currently v9) is the cleanest option—it packages your compiled web build (dist/) into a native Android and iOS project with full WebGL support.

1. System Tools to Install on Your Windows PC
Node.js 24+ (minimum requirement for Capacitor 9; Node 22+ if you pin Capacitor 8)

Java Development Kit (JDK) 21 (required by modern Android Gradle plugins)

Android Studio (2026.1.4 or newer): Installs the Android SDK, adb (USB debugging), Gradle, and Android Emulators. Once installed, open SDK Manager inside Android Studio and make sure Android SDK Platform 36+, Android SDK Build-Tools, and Android SDK Platform-Tools are checked.

Apple / iOS Caveat on Windows: You cannot compile, code-sign, or upload an iOS app locally on Windows—Apple strictly requires Xcode (27.0+) running on macOS (Capacitor 9 uses Swift Package Manager out of the box, so CocoaPods is no longer needed). You can still generate and commit the ios/ folder on Windows, then build the .ipa using a cloud Mac CI/CD runner (GitHub Actions macos-latest, Codemagic, or Ionic Appflow) or a physical Mac.

2. VS Code Extensions (Optional)
Everything works via the VS Code terminal, but two extensions make the workflow smoother:

Ionic (ionic.ionic): Official extension for Capacitor. Adds a sidebar panel to run cap sync, launch on connected Android devices, and check environment health (cap doctor) with one click.

Gradle for Java (vscjava.vscode-gradle): Helpful only if you want syntax/build support when inspecting files inside the generated android/ folder.

3. Project Setup in Your Game Repository
Run these in your VS Code terminal inside your project folder:

Bash
# 1. Install Capacitor core, CLI, and platform packages
npm install @capacitor/core @capacitor/android @capacitor/ios
npm install -D @capacitor/cli

# 2. Initialize Capacitor (set Web Asset Directory to "dist" for Vite)
npx cap init "TDG" "com.yourname.tdg" --web-dir dist

# 3. Build your web game first, then generate the native folders
npm run build
npx cap add android
npx cap add ios
Daily Build & APK Export Workflow
Whenever you change your TypeScript/shader/UI code:

Bash
npm run build && npx cap sync
Test on your Android phone over USB: npx cap run android (with USB Debugging enabled in Android Developer Options).

Build a distributable .apk or Play Store .aab: Run npx cap open android to open the project in Android Studio, then click Build → Generate Signed App Bundle / APK.