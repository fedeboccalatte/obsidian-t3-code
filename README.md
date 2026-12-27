# Vault Threads for T3 Code

An independent port of the [T3 Code](https://t3.codes/) workflow for Obsidian Desktop. Keep a note open on the left and a conversation on the right. Cite a paragraph, ask for a change, then review the diff before you move on.

![Open the T3 ribbon, cite the active note and choose a model](docs/images/overview.png)

## Why T3 Code?

Credit goes to [the T3 Code team and contributors](https://github.com/pingdotgg/t3code) for the engine, agent integrations and thread workflow. The strength of T3 Code is continuity. Connect this port to the same engine you use on the desktop and you can return to a project, its conversations and its models. The port adds vault navigation, note citations and editor commands. It is not an official T3 Code or Obsidian release.

## Install the preview

1. Install Obsidian Desktop 1.11.4 or newer and [T3 Code Desktop](https://t3.codes/download). Configure your provider in T3 and check that it works. Providers may require a subscription or usage fees.
2. Get **main.js**, **manifest.json** and **styles.css** from the same [release](https://github.com/fedeboccalatte/obsidian-t3-code/releases) or [build them locally](docs/DEVELOPMENT.md).
3. Put the three files directly inside **.obsidian/plugins/vault-threads/** in a trusted test vault. Disable the older t3-code prototype first. Both register the same view. Do not copy data.json.
4. Restart Obsidian and enable **Vault Threads for T3 Code** under **Settings → Community plugins**. This preview is awaiting submission.

## Connect a project

![Desktop detection, optional vault registration and supervised editing in Settings](docs/images/settings.png)

1. Under plugin settings, use **Open** to launch the detected app or **Scan again** to scan again. If needed, use **Download T3 Code**. Leave the URL and token blank for normal local discovery. The screenshot uses a dedicated test server.
2. Open **T3** in the ribbon. Select an existing project or link the vault from the sidebar. Automatic registration is optional and off by default. Check the project name above the draft.
3. Keep **Ask before edits** (Supervised) for new threads to request approval for edits. Existing threads retain their own permissions.

## Use Obsidian and Desktop independently

The T3 background service lets either app work while the other is closed. When the engine is offline, select **Install service** in the plugin. It starts when you sign in to your computer.

The next time you open T3 Code Desktop (0.1.18 or newer), choose **Turn off and open**. If your projects are missing there, run `t3 pair` and add the link under **Settings → Environments**. Both apps then share the same projects and conversations.

## Ask about a note

![Review the citation in the draft, attach files if needed and send with the arrow](docs/images/citation.png)

Click **Cite** to add the active note to your draft. To share a smaller excerpt, highlight text and run **Cite selected text in T3 Code** in the command palette. Review the citation chip and any attachments. For the sample field notes, try this prompt.

> Identify one variable missing from my observations. Suggest a sentence for the next visit and wait for approval before editing.

Choose a model and press the up arrow. Inspect proposed edits in the thread diff. Run **New T3 Code thread in vault** to start a separate conversation.

## Follow parallel work

When T3 delegates a task, expand **Subagents** above the conversation. The badge counts running agents. Each row shows the task, status, model and elapsed time when available. Completed work stays accessible after it leaves the active list.

![Three example agents with running, waiting and completed states](docs/images/agents.png)

Open a row to read its assignment and reply. The main conversation stays visible below. Use the arrow keys to navigate, Enter to open and Esc to go back. The viewer is read-only. When the provider supplies only a summary, the panel shows the available prompt and result instead of a transcript.

![A completed task with its original instruction and response](docs/images/detail.png)

The two subagent screenshots use sample events in a demo vault.

## Data and access

The plugin can read local files, invoke the T3 CLI, install or start the T3 background service and connect over HTTP and WebSocket. The engine can access the selected workspace under its permissions. Prompts, citations, files and voice input may reach the engine and configured providers. A citation does not restrict workspace access. Back up your vault and check provider retention and costs.

Local sign-in requests a 24-hour session through the CLI. Tokens use Obsidian SecretStorage with a memory-only fallback. Keep data.json out of version control. Removing a stored token does not revoke a server session. Use only a trusted HTTPS endpoint for remote access.

## Troubleshooting

| Symptom | Action |
| --- | --- |
| Desktop missing | Start T3 manually. A nonstandard install can still work with the CLI. |
| CLI missing | Enable the t3 command in T3 Desktop. Set **T3 CLI path** if needed. Typical paths are ~/.t3/bin/t3 on macOS and %USERPROFILE%\.t3\bin\t3.cmd on Windows. |
| Disconnected | Start the engine, check T3 home, clear obsolete URL overrides and select **Reconnect**. |
| "This T3 home is unavailable" when opening T3 Code Desktop | Update Desktop to 0.1.18 or newer. Older versions cannot open while the background service runs. |
| Missing project or model | Choose a project or link the vault. Check provider sign-in in T3 Code. |

## Updates

After directory approval, use **Settings → Community plugins → Check for updates → Update**. For a manual preview, replace only the three release files while the plugin is disabled. See [release automation](docs/DEVELOPMENT.md) and [third-party credits](THIRD_PARTY_NOTICES.md).
