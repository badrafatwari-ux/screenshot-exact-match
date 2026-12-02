# Plan: Make the academy Android Studio-ready

## What will change
- Fix the Explore and Learn route layouts so their existing index pages and nested dictionary, tools, modules, and lessons all render at their own addresses.
- Prepare a fully local Capacitor build: app identity, Android platform configuration, bundled web files for all built-in pages, launcher artwork, and clear Android Studio import/build instructions.
- Preserve the academy's offline-only, device-local design; do not add accounts, cloud services, or network-dependent learning content.

## Technical approach
- Keep TanStack Start and its current web behavior; make the Explore/Learn parents outlet-only layouts and move their existing screen content into index leaves.
- Configure a static route set for the app's fixed content and generated lessons, then point Capacitor at the verified static client output.
- Add route regressions and verify the production output, packaged page paths, and Capacitor Android scaffold.

## Verification and limits
- Run the targeted tests, production build, and browser checks for the dictionary and lesson flows.
- The current sandbox has no Java, Android SDK, or Gradle; the Android source project can be prepared for import, but a device/emulator build must be confirmed in Android Studio.
