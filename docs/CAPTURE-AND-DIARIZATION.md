# Capture & Speaker Diarization

Mimir captures your **microphone** and **system audio** as two strictly separate 16 kHz mono streams—never mixing them before transcription.

## Dual-Channel Pipeline

1. **Audio Capture (`mimir-audio`):**
   - **macOS:** Microphone via `cpal` + CoreAudio, system output via `ScreenCaptureKit` (`mimir-sc-tap`).
   - **Windows:** WASAPI microphone + WASAPI loopback.
   - **Linux:** PipeWire / ALSA microphone + monitor loopback.
2. **Bleed Gating & Ghost Deduplication:**
   - `BleedGate` suppresses speaker-to-mic bleed when system output is loud and your mic is quiet.
   - `is_ghost_bleed` checks text overlap within a 500 ms window so echoed remote speech is never attributed to `Host`.
3. **Neural VAD (`SileroVadOnnx`):**
   - Silero VAD v5 (`silero_vad.onnx`) segments speech cleanly with hangover padding and hard-caps chunks under 30 seconds (falling back to RMS VAD if the ONNX model isn't installed).
4. **On-Device ASR (`mimir-whistle`):**
   - Cactus Compute's **Whistle AI** (`whistle.cact`, 16.9 MB) runs on CPU with word-level timestamps and **Aho-Corasick keyword biasing** (including saved Keyword Presets).

## Speaker Diarization & Voiceprints

- **System Channel (`Speaker 1`, `Speaker 2`, …):** Clustered using **WeSpeaker CAM++** ONNX speaker embeddings (`speaker_embed.onnx`). Short `< 1.2s` backchannels are guarded from spawning phantom new speakers.
- **Mic Channel (`Host` or `--diarize-mic`):** Attributed to `Host` by default, or clustered into `Host`, `Local Speaker 2`, … when **Diarize multiple local mic speakers** is enabled for in-room meetings.
- **Enrolled Voiceprints:** Enroll recurring teammates locally so Mimir recognizes them by name automatically across sessions:

```sh
mimir enroll "Alice" path/to/alice_sample.wav
mimir voiceprints
```

## Post-Processing Cleanup & Auto-Titling

- **Conservative Cleanup:** Optional post-processing using **Qwen 2.5 0.5B Instruct** (pure-Rust `candle-transformers`) + heuristic stutter collapse and keyword casing. Original `raw_text` is preserved in SQLite so you can switch between **Cleaned**, **Raw**, and **Diff** views or revert anytime (`mimir revert <uuid>`).
- **Lightweight Auto-Titling:** Optional 24-token Qwen topic titling (with fast extractive fallback) for untitled sessions on recording stop, via the **Auto-Title** button, or via `mimir title [uuid]`. Explicit and calendar-prefilled titles are never overwritten automatically.
