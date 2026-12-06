# Getting Started

Mimir runs natively on **macOS**, **Windows**, and **Linux** with no cloud accounts or API keys.

## 1. Install or Build

Download a prebuilt release from [GitHub Releases](https://github.com/skullzarmy/Mimir/releases), or build from source with Rust:

```sh
git clone https://github.com/skullzarmy/Mimir.git
cd Mimir
cargo build --release --bin mimir --bin mimir-desktop
```

### macOS App Bundle (`.app` / `.dmg`)

On macOS, build the signed `Mimir.app` bundle (which includes the `ScreenCaptureKit` system audio helper `mimir-sc-tap` and `EventKit` calendar helper `mimir-calendar`):

```sh
./macos/scripts/bundle.sh
./macos/scripts/package_dmg.sh
# Outputs: macos/build/Mimir.app and macos/build/Mimir.dmg
```

Copy `macos/build/Mimir.app` to `/Applications/Mimir.app`. On first launch, macOS will prompt for **Microphone** and **Screen & System Audio Recording** permissions.

## 2. Fetch Local Models

Mimir downloads and SHA-256 verifies all local models into your local Mimir data directory:

```sh
# Download Whistle ASR (16.9 MB) only
./target/release/mimir fetch

# Download Whistle + Silero VAD + WeSpeaker CAM++ speaker embeddings + Qwen 2.5 0.5B cleanup
./target/release/mimir fetch --all
```

You can also download or manage models directly inside **Settings → Local Models** in the desktop app, or inspect them with:

```sh
./target/release/mimir models status
```

## 3. Connect Your Assistants & Start Capturing

```sh
# Register Mimir MCP with installed AI clients (Claude, Cursor, Windsurf, Gemini CLI, etc.)
./target/release/mimir connect

# Start dual-channel capture with live terminal output and local HTTP/SSE server
./target/release/mimir start --tail --serve
```

Or launch `mimir-desktop` (`Mimir.app` on macOS) for the full visual workspace.

## Next Steps

- [Capture & Diarization](CAPTURE-AND-DIARIZATION.md) — dual-channel audio, voiceprints, cleanup, and auto-titling
- [Calendar & Call Apps](CALENDAR-AND-CALL-APPS.md) — 1-click Join & Record and OS call detection
- [MCP & Assistants](MCP-AND-ASSISTANTS.md) — MCP tools, HTTP/SSE API, CLI, and drop folder
- [Fully Local Inference with USBuddy](LOCAL-INFERENCE-USBUDDY.md) — pair Mimir with USBuddy for offline summaries
