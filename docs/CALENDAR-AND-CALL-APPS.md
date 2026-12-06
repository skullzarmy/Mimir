# Calendar Integration & Call-App Detection

Mimir connects to your local calendars and OS call windows so recording starts with the right meeting title, attendee keywords, and speaker context—without any bot joining your call.

## Local Calendar Integration

Mimir aggregates upcoming and active events across:

- **macOS Apple Calendar (`EventKit`):** Reads iCloud, Google, and Exchange/Outlook calendars already synced on your Mac via `mimir-calendar`.
- **Thunderbird Local SQLite:** Reads local Thunderbird calendar profiles automatically.
- **`.ics` / iCalendar Feeds:** Poll any private `.ics` URL or local `.ics` file path (cross-platform).
- **CalDAV:** Connect Fastmail, Nextcloud, iCloud, or self-hosted CalDAV servers.
- **Google & Microsoft OAuth:** Optional local OAuth calendar sync.

When a meeting is starting soon or in progress, the Capture view surfaces **Join & Record** (opens Zoom/Meet/Teams/Webex link and starts capture) and **Record Only**, prefilling the session title and seeding attendee names into Whistle's keyword biasing.

## OS Call-App Detection

When **Auto-detect active calls** is enabled (or while in Capture view), Mimir inspects local processes, browser tabs, and window titles across:

- **Call apps:** Zoom (`zoom.us` / `CptHost`), Microsoft Teams, Google Meet, Slack Huddles, Discord, FaceTime, and Webex.
- **Browsers:** Google Chrome, Safari, Firefox, Microsoft Edge, Arc, Brave, Vivaldi, Opera, Zen, and Orion.

On macOS (when **Accessibility** permission is granted) and Windows (`UIAutomationClient`), Mimir also reads visible participant and active-speaker labels from call windows to seed keywords and auto-name generic `Speaker N` labels during live capture.
