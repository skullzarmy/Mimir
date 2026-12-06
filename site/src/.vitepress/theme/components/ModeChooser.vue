<script setup lang="ts">
import { ref } from 'vue';
import { withBase } from 'vitepress';

interface SetupMode {
  id: string;
  title: string;
  subtitle: string;
  heading: string;
  description: string;
  command: string;
  primaryLabel: string;
  primaryLink: string;
  secondaryLabel?: string;
  secondaryLink?: string;
}

const modes: SetupMode[] = [
  {
    id: 'desktop',
    title: 'Desktop App',
    subtitle: 'macOS, Windows & Linux',
    heading: 'Native Obsidian Prism desktop app',
    description:
      'One cross-platform eframe workspace with live mic + system meters, calendar Join & Record, OS call-app detection, speaker chips, and encrypted SQLite search.',
    command: 'cargo run --release --bin mimir-desktop',
    primaryLabel: 'Getting Started →',
    primaryLink: '/docs/getting-started',
    secondaryLabel: 'Capture & Diarization →',
    secondaryLink: '/docs/capture-and-diarization',
  },
  {
    id: 'cli',
    title: 'CLI & Pipes',
    subtitle: 'Daemon, tail & exports',
    heading: 'Scriptable capture & drop-folder sync',
    description:
      'Run headless dual-channel capture, tail live turns to stdout, export Markdown/JSONL/SRT/VTT, or auto-sync finalized notes straight into an Obsidian vault.',
    command: 'mimir fetch --all && mimir start --tail --serve',
    primaryLabel: 'CLI & API Reference →',
    primaryLink: '/docs/mcp-and-assistants',
  },
  {
    id: 'mcp',
    title: 'MCP & Editors',
    subtitle: 'Claude, Cursor, Windsurf',
    heading: 'Zero-friction assistant memory over MCP',
    description:
      'Auto-register Mimir with installed AI tools via `mimir connect`. Assistants fetch transcripts, store reusable summaries via `save_summary`, and rename sessions.',
    command: 'mimir connect && mimir mcp',
    primaryLabel: 'MCP Tools Guide →',
    primaryLink: '/docs/mcp-and-assistants',
  },
  {
    id: 'usbuddy',
    title: 'USBuddy Local AI',
    subtitle: '100% air-gapped notes',
    heading: 'Pair Mimir with USBuddy for offline inference',
    description:
      'Keep everything local: Mimir captures and diarizes calls on-device while its sister app USBuddy summarizes transcripts in RAM with your portable GGUF model and writes notes back via MCP.',
    command: 'mimir start --tail --serve   # connects to USBuddy on 127.0.0.1:7331/mcp',
    primaryLabel: 'USBuddy Setup Guide →',
    primaryLink: '/docs/local-inference-usbuddy',
    secondaryLabel: 'Get USBuddy ↗',
    secondaryLink: 'https://skullzarmy.github.io/USBuddy/',
  },
];

const selectedId = ref('desktop');
const current = () => modes.find((m) => m.id === selectedId.value) ?? modes[0];
</script>

<template>
  <div>
    <div class="mimir-chooser-tabs" role="tablist" aria-label="Mimir setups">
      <button
        v-for="m in modes"
        :key="m.id"
        type="button"
        role="tab"
        :aria-selected="selectedId === m.id"
        class="mimir-chooser-tab"
        :class="{ active: selectedId === m.id }"
        @click="selectedId = m.id"
      >
        <div class="mimir-chooser-tab-title">{{ m.title }}</div>
        <div class="mimir-chooser-tab-sub">{{ m.subtitle }}</div>
      </button>
    </div>

    <div class="mimir-chooser-panel" role="tabpanel">
      <h3>{{ current().heading }}</h3>
      <p>{{ current().description }}</p>
      <div class="mimir-chooser-code">
        <code>{{ current().command }}</code>
      </div>
      <div class="mimir-chooser-links">
        <a :href="withBase(current().primaryLink)">{{ current().primaryLabel }}</a>
        <a
          v-if="current().secondaryLink && current().secondaryLink!.startsWith('http')"
          :href="current().secondaryLink"
          target="_blank"
          rel="noreferrer"
        >
          {{ current().secondaryLabel }}
        </a>
        <a
          v-else-if="current().secondaryLink"
          :href="withBase(current().secondaryLink!)"
        >
          {{ current().secondaryLabel }}
        </a>
      </div>
    </div>
  </div>
</template>
