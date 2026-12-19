# Development

With Node.js 22 or 24, run npm ci and npm test. Tests rebuild main.js, check syntax and verify discovery, credentials, packaging and documentation. Run npm run build to rebuild alone. Copy main.js, styles.css and manifest.json into .obsidian/plugins/vault-threads/ in a disposable vault.

The starting point was an installed 0.1.1 esbuild bundle. The readable JavaScript in src/ was recovered and formatted from it. Original TypeScript, source maps and the original dependency lockfile were unavailable. Some identifiers remain abbreviated. build.mjs joins the files in their original shared scope. runtime and editor contain vendored code. defaults, desktop, connection, vault, composer and ui contain integration code.

## Release a new version

Merge changes to main and check that Verify passed. Set minAppVersion in manifest.json if requirements changed. In GitHub select **Actions → Release → Run workflow**, select main and enter the next numeric version, for example 0.1.3. This publishes immediately. No v prefix.

The workflow updates manifest, compatibility history and npm metadata, tests, pushes the commit and tag atomically and creates a release with the three assets. Grant Actions write access to contents. If asset upload fails after the tag push, rerun npm ci and npm test on that tag and use gh release create with the existing tag and the three files, or gh release upload if the release exists. Never reuse a published version.

The first preview is staged separately. After directory acceptance Obsidian discovers compatible GitHub releases through the manifest and versions.json. Users install updates with the built-in update controls. There is no background code downloader in this plugin.

## Preview 0.1.2

Windows smoke test with Obsidian 1.15.1 and T3 engine 0.1.17 in an isolated profile. Verified plugin activation, connection to a dedicated loopback server, CLI authentication, project visibility, settings, supervised default and a note citation in a draft. No paid model request, voice transcription or agent edit was sent. Desktop paths on macOS were simulated.

## Before public submission

- Recover the upstream project and verify every bundled dependency, version and license. Replace recovered vendor sections with locked dependencies. Confirm distribution terms with the author. The evaluation license is provisional.
- Test on a real Mac and on the minimum declared desktop release. Verify fresh install, offline mode, CLI missing, custom paths, denied edits, provider errors, voice, file attachments, reconnect and uninstall.
- Recheck the directory for ID and name collisions. Disable the prototype first. Never publish a vault, data.json, logs or credentials.
- Follow the [submission guide](https://docs.obsidian.md/plugins/releasing/submit-plugin) and [developer policies](https://docs.obsidian.md/Developer+policies). Make the repository public after review, publish the matching version tag and verify all three assets.
- Submit through https://community.obsidian.md with an Obsidian account. Check that README images load anonymously.
