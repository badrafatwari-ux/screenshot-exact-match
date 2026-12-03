# Roadmap — Basics Political Science

Fully offline, mobile-first political science academy. No backend; localStorage only.

## Done
- [x] Design system (navy/gold/paper, dark mode) in `src/styles.css`
- [x] Versioned local storage, progress state, gamification, and daily learning logic
- [x] Quiz engine (multiple choice, true/false, matching), common UI, and 100+ term dictionary
- [x] Twelve modules with structured lessons and module exams, all registered in the curriculum
- [x] Home, Learn, Explore and its six tools, Progress, and Profile routes
- [x] Simulator, comparison, timeline, thinkers, power structure, notes, bookmarks, and settings
- [x] Recently opened lessons on Home and working links for saved lessons on Profile
- [x] Curriculum and recent-history regression tests

## Notes
- Routing is TanStack Start (platform-fixed); app data is bundled/local per spec.
- Route naming uses un-nesting (`learn.$moduleId_.tsx`) so pages are independent.
- Every route file needs its own head() metadata.

## Current request
- [x] Fix Explore/Learn layouts so nested tools, modules, and lessons render.
- [x] Prepare an offline Capacitor web bundle, launcher artwork, and Android Studio project.
- [ ] Verify static packaged pages and Android scaffold; a native Gradle build still requires Android Studio's JDK and SDK.
