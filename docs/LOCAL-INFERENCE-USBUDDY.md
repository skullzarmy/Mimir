# Fully Local Inference with USBuddy

Mimir focuses strictly on covert audio capture, diarization, and encrypted transcript storage—delegating heavy LLM summarization, Q&A, and action-item extraction to your assistant of choice over MCP.

If you want that entire stack to stay **100% offline on your own hardware**, pair Mimir with its sister app **[USBuddy](https://github.com/skullzarmy/USBuddy)** ([website](https://skullzarmy.github.io/USBuddy/)).

## How They Work Together

1. **Mimir** captures dual-channel call audio locally, transcribes with Whistle AI (`16.9 MB`), diarizes speakers with WeSpeaker CAM++, and serves the session over local MCP (`127.0.0.1:7331/mcp` or `mimir mcp`).
2. **USBuddy** runs local GGUF models (`llama-server` on macOS, Linux, or Windows, portable on an exFAT drive or local folder) with a built-in **Mimir Meetings** client.
3. USBuddy pulls your live or finished transcript into RAM, runs your local model to produce structured meeting notes and action items, and writes them back to Mimir via `save_summary`—so Mimir caches the result in SQLite and renders it in its Markdown viewer.

## Setup

1. Install Mimir and fetch models:
   ```sh
   mimir fetch --all
   mimir start --tail --serve
   ```
2. Install **[USBuddy](https://github.com/skullzarmy/USBuddy/releases)** and load a local GGUF model (for example `Qwen 3.5 4B` on 8 GB RAM or `Qwen 3.5 9B` / `Gemma 4 12B` on 16 GB+ RAM).
3. Open **Mimir Meetings** in USBuddy Chat to stream live utterances (`get_live_transcript`), search past calls (`search_transcripts`), summarize locally, and click **Save summary to Mimir** (`save_summary`).

See USBuddy's [Mimir Meetings guide](https://skullzarmy.github.io/USBuddy/docs/mimir-meetings) for full details on the USBuddy side, including optional encrypted vault storage on the drive.
