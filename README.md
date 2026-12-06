<div align="center">

<img src="assets/brand/mimir-icon.svg" width="128" alt="Mimir">

# Mimir

**100% local, covert dual-channel meeting transcription.**

[Website](https://skullzarmy.github.io/Mimir/) ·
[Getting Started](docs/GETTING-STARTED.md) ·
[Capture & Diarization](docs/CAPTURE-AND-DIARIZATION.md) ·
[Calendar & Call Apps](docs/CALENDAR-AND-CALL-APPS.md) ·
[MCP & Assistants](docs/MCP-AND-ASSISTANTS.md) ·
[USBuddy Local AI](docs/LOCAL-INFERENCE-USBUDDY.md)

</div>

---

Dual-channel microphone and system-audio capture, local speaker diarization, and encrypted transcript memory in one native Rust binary. Record Zoom, Google Meet, Microsoft Teams, Slack, Discord, FaceTime, or in-room conversations without bots joining your call or audio leaving your machine.

Pair Mimir with any AI assistant over MCP—or connect it directly to its sister app **[USBuddy](https://github.com/skullzarmy/USBuddy)** for a 100% offline, air-gapped meeting notes and summarization stack.

## Workflows

### Desktop App & Live Capture
Cross-platform `eframe` desktop app (`mimir-desktop` / `Mimir.app`) for macOS, Windows, and Linux. Captures your mic (`Host`) and system output (`System`) simultaneously with acoustic bleed gating, neural Silero VAD, WeSpeaker CAM++ speaker embeddings, and optional ChaCha20-Poly1305 encryption at rest.

[Capture & Diarization guide](docs/CAPTURE-AND-DIARIZATION.md)

### Calendar & Call-App Awareness
Integrates with local calendars (Apple Calendar via `EventKit`, Thunderbird SQLite, `.ics` feeds, CalDAV, and Google/Microsoft OAuth) for 1-click **Join & Record**, plus OS-level call detection across Zoom, Meet, Teams, Slack, Discord, FaceTime, and Webex to prefill titles and participant keywords.

[Calendar & Call Apps guide](docs/CALENDAR-AND-CALL-APPS.md)

### Assistant Bridge & MCP
Stdio MCP (`mimir mcp`), one-click `mimir connect` registration (Claude Desktop, Claude Code, Cursor, Gemini CLI, Antigravity, Windsurf), token-gated loopback HTTP/SSE (`127.0.0.1:7331`), CLI pipes, and Markdown/JSONL drop-folder sync. Assistants can read transcripts (`get_transcript`), cache summaries (`save_summary` / `get_summary`), and rename sessions (`rename_session`).

[MCP & Assistants guide](docs/MCP-AND-ASSISTANTS.md)

### Fully Local Inference with USBuddy
Want completely offline meeting summaries, action items, and Q&A with zero cloud APIs? Pair Mimir with its sister app **[USBuddy](https://github.com/skullzarmy/USBuddy)** (`https://skullzarmy.github.io/USBuddy/`). USBuddy includes a built-in Mimir MCP client (`127.0.0.1:7331/mcp` or `mimir mcp`) that pulls live transcripts into RAM, summarizes with your local GGUF model, and saves structured notes back to Mimir.

[USBuddy Local AI guide](docs/LOCAL-INFERENCE-USBUDDY.md)

## Quickstart

Download a release from [GitHub Releases](https://github.com/skullzarmy/Mimir/releases), or build from source:

```sh
git clone https://github.com/skullzarmy/Mimir.git
cd Mimir
cargo build --release --bin mimir --bin mimir-desktop
./target/release/mimir fetch --all
./target/release/mimir connect
./target/release/mimir start --tail --serve
```

On macOS, build the signed `.app` bundle and `.dmg` installer with `./macos/scripts/bundle.sh` and `./macos/scripts/package_dmg.sh`. See [Getting Started](docs/GETTING-STARTED.md).

## Comparison

| Capability | Mimir | Cloud Meeting Bots | OS Voice Memos / Dictation |
| --- | --- | --- | --- |
| Covert (no bot in call) | Yes | No ("Bot joined") | Yes |
| Mic + System separation | Dual-channel (`Host` vs `System`) | Mixed / server-side | Mic-only |
| Local speaker diarization | WeSpeaker CAM++ ONNX + voiceprints | Cloud | None |
| Offline CPU transcription | Whistle AI (`16.9 MB`) + Silero VAD | Cloud upload | Partial |
| At-rest encryption | ChaCha20-Poly1305 (DB, FTS5, WAL, WAV) | Vendor disk | OS disk |
| Assistant protocols | MCP (`stdio` + HTTP/SSE), CLI, Drop dir | SaaS exports | Manual copy |
| Cross-platform | macOS, Windows, Linux | Web / SaaS | Single OS |

## Reference

- [Architecture](ARCHITECTURE.md)
- [Getting Started](docs/GETTING-STARTED.md)
- [Capture & Diarization](docs/CAPTURE-AND-DIARIZATION.md)
- [Calendar & Call Apps](docs/CALENDAR-AND-CALL-APPS.md)
- [MCP & Assistants](docs/MCP-AND-ASSISTANTS.md)
- [USBuddy Local AI](docs/LOCAL-INFERENCE-USBUDDY.md)
- [Security](SECURITY.md) · [License (The Unlicense)](LICENSE)
