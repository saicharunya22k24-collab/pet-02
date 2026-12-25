# Changelog

All notable commit-by-commit progressions for this project are documented in this file (most recent first).

---

## [f55cb42] - 2026-12-25 20:52:19 IST

- **Progression**: `35365b8` --> `f55cb42`
- **Old Commit Hash**: `35365b8`
- **New Commit Hash**: `f55cb42`
- **Timestamp (IST)**: 2026-12-25 20:52:19 IST
- **Commit Message**: feat: add PetHealth Passport APK

### Progression Summary
Built a debug Android WebView wrapper for the PetHealth Passport live PWA.
Added PetHealth-Passport-1.0.0.apk to the Common-Template apk folder.

### Keylogger Report
No keylogger .log files are present in setup/keylogger/Windows/logs/.
No keylogger activity could be compared with this commit.

---

## [926a4eb] - 2026-12-25 20:40:13 IST

- **Progression**: `120c796` --> `926a4eb`
- **Old Commit Hash**: `120c796`
- **New Commit Hash**: `926a4eb`
- **Timestamp (IST)**: 2026-12-25 20:40:13 IST
- **Commit Message**: fix: improve PWA manifest and service worker

### Progression Summary
Expanded the PWA manifest with description, identifier, scope, orientation, and categories.
Updated the service worker cache, activation cleanup, and offline handling.

### Keylogger Report
No keylogger .log files are present in setup/keylogger/Windows/logs/.
No keylogger activity could be compared with this commit.

---

## [6b60aa8] - 2026-12-25 20:40:13 IST

- **Progression**: `52d0293` --> `6b60aa8`
- **Old Commit Hash**: `52d0293`
- **New Commit Hash**: `6b60aa8`
- **Timestamp (IST)**: 2026-12-25 20:40:13 IST
- **Commit Message**: fix: add PWA icons for Android packaging

### Progression Summary
Added 192px and 512px PNG icons for PWA and Android packaging.
Updated the web manifest with icon declarations and application scope.

### Keylogger Report
No keylogger .log files are present in setup/keylogger/Windows/logs/.
No keylogger activity could be compared with this commit.

---

## [44b9d77] - 2026-12-25 20:29:50 IST

- **Progression**: `97b3c00` --> `44b9d77`
- **Old Commit Hash**: `97b3c00`
- **New Commit Hash**: `44b9d77`
- **Timestamp (IST)**: 2026-12-25 20:29:50 IST
- **Commit Message**: feat: publish PetHealth Passport PWA

### Progression Summary
Published the PetHealth Passport PWA entry files at the repository root for GitHub Pages.
Added the HTML, CSS, JavaScript, manifest, and service worker required for the live site.

### Keylogger Report
No keylogger .log files are present in setup/keylogger/Windows/logs/.
No keylogger activity could be compared with this commit.

---

## [1d24a04] - 2026-12-25 19:36:00 IST

- **Progression**: `a2b4a70` --> `85e0a69` --> `1d24a04`
- **Old Commit Hash**: `a2b4a70`
- **New Commit Hash**: `1d24a04`
- **Timestamp (IST)**: 2026-12-25 19:36:00 IST
- **Commit Message**: chore: baseline template audit

### Progression Summary
Completed the template audit and recorded the repository, tool, wiring, and Git state.
Added the Copilot custom agent definition for commit-progression-changelog-builder.
Added the vanilla HTML/CSS/JavaScript PetHealth Passport PWA files under Source-Code.

### Keylogger Report
No keylogger .log files are present in setup/keylogger/Windows/logs/.
No keylogger activity could be compared with this commit.

---

## [a2b4a70] - 2026-12-10 23:51:22 IST

- **Progression**: `a46535e` --> `57bde24` --> `a2b4a70`
- **Old Commit Hash**: `a46535e`
- **New Commit Hash**: `a2b4a70`
- **Timestamp (IST)**: `2026-12-10 23:51:22 IST`
- **Commit Message**: `chore(template): single-copy agent layout and 5-step build prompt`

### Progression Summary
Removed the duplicate root .agents/, keylogger/ and .opencode/commands copies so setup/ is the single home for the agent.
Added a root opencode.json that registers the nested skill, loads setup/AGENTS.md and defines /commit from setup/COMMIT_COMMAND.md.
Renamed the app folder SRC/ to Source-Code/ and rewrote PROMPT.md as a five-step build plan with commit checkpoints, screenshots, APK and AAB output.
Deleted the 53.63 MB apk/app-release.apk artifact and repointed setup docs, SKILL.md and update_changelog.py to setup/ paths.

### Keylogger Report
setup/keylogger/Windows/logs/2026-12-10__22-20-26.log (6.8 KB) covers this session in VS Code on application-02.
It records the OpenCode chat asking which files matter, the request to stop duplicating the agent, and the SRC to Source-Code rename.
It also shows edits to PROMPT.md, README.md and COMMIT_COMMAND.md, plus typing /commit.
A newer log, 2026-12-10__23-00-00.log, is empty, and no root keylogger/ logs exist because that folder was removed.

---

## [a46535e] - 2026-12-10 22:34:40 IST

- **Progression**: `None (Initial Commit)` --> `a46535e`
- **Old Commit Hash**: `None (Initial Commit)`
- **New Commit Hash**: `a46535e`
- **Timestamp (IST)**: `2026-12-10 22:34:40 IST`
- **Commit Message**: `first commit on the opencode`

### Progression Summary
Added the commit-progression-changelog-builder skill and the /commit slash command.
Documented the mandatory two-commit changelog workflow in AGENTS.md and PROMPT.md.
Promoted the keylogger to keylogger/ with logs/.gitkeep tracked and binaries/logs ignored.
Captured the initial project template (docs, assets, APK) in the repository's first commit.

### Keylogger Report
keylogger/Windows/logs/ contains only .gitkeep; no promoted-keylogger .log exists for this session.
The active keylogger is klog_main.exe (pid 11636) running from setup/keylogger/Windows/, writing to setup logs.
Its newest log, 2026-12-10__22-20-26.log, records the VS Code edits and git add/commit typing behind this commit.
No root-path keylog matched this commit; start the promoted keylogger/Windows copy to populate that folder.

---
