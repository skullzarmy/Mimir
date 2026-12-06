---
layout: home
title: Mimir
titleTemplate: 100% local, covert dual-channel meeting transcription

hero:
  name: Mimir
  text: Local meeting memory, zero bots.
  tagline: Dual-channel mic and system audio capture, ONNX speaker diarization, and encrypted transcript search on macOS, Windows, and Linux.
  image:
    src: /mimir-icon.svg
    alt: Mimir logo
  actions:
    - theme: brand
      text: Get Started
      link: /docs/getting-started
    - theme: alt
      text: USBuddy Local AI
      link: /docs/local-inference-usbuddy
    - theme: alt
      text: GitHub
      link: https://github.com/skullzarmy/Mimir
---

<section class="mimir-section">
  <h2>Four ways to run Mimir</h2>
  <p class="mimir-section-lead">
    Use the desktop app standalone, script the CLI, connect your coding assistant over MCP, or pair with USBuddy for 100% offline local summaries.
  </p>
  <ModeChooser />
</section>

<section class="mimir-section">
  <h2>What is in the box</h2>
  <div class="mimir-card-grid">
    <div class="mimir-card">
      <h3>Dual-channel capture</h3>
      <p>
        Keeps your microphone (<code>Host</code>) and system audio (<code>System</code>) strictly separate with acoustic bleed gating and ghost-echo deduplication.
      </p>
    </div>
    <div class="mimir-card">
      <h3>Local ONNX &amp; Whistle AI</h3>
      <p>
        Runs Whistle CPU ASR (<code>16.9 MB</code>), Silero VAD v5, and WeSpeaker CAM++ speaker embeddings completely offline with SHA-256 verification.
      </p>
    </div>
    <div class="mimir-card">
      <h3>Calendar &amp; call detection</h3>
      <p>
        1-click <strong>Join &amp; Record</strong> from Apple Calendar, Thunderbird, <code>.ics</code>, CalDAV, or OAuth—plus OS call-app detection for Zoom, Meet, Teams, Slack, and Discord.
      </p>
    </div>
    <div class="mimir-card">
      <h3>Encrypted &amp; MCP-ready</h3>
      <p>
        Optional ChaCha20-Poly1305 encryption for SQLite, FTS5 search, WAL, and WAV archives—served to Claude, Cursor, or USBuddy over local MCP.
      </p>
    </div>
  </div>
</section>
