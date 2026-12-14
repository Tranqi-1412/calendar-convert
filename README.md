# CalendarConvert

A free, MIT-licensed browser tool that turns structured text into `.ics` calendar files. No account, backend or external dependencies are required.

## Quick start

Clone or download this repository, then run `python3 -m http.server 8000` in its folder and open http://localhost:8000. Alternatively, deploy the root directory using GitHub Pages over HTTPS.

Enter one event per line:

```text
2027-01-05 | 09:00-10:30 | Maths revision | Library
2027-01-06 | all-day | Project deadline
```

Preview the events, fix any validation errors and download the calendar file. Import it into your calendar application and check the resulting dates and times.

## Current limitations

- Dates use YYYY-MM-DD and times use 24-hour notation.
- Timed events are floating local times, not fixed time-zone events.
- Overnight and multi-day events, recurrence, PDFs and natural-language parsing are not supported yet.
- Repeated exports generate new event IDs; importing twice may create duplicates.
- Compatibility with specific calendar applications still needs manual testing.

## Development

Run `node --test calendar.test.mjs` with Node.js 20 or newer. The browser interface uses vanilla JavaScript and processes event text locally. Contributions and reproducible bug reports are welcome; avoid including personal calendar details in public issues.

## Roadmap

CSV import, time-zone support, PDF timetable extraction and accessibility testing.

## Licence

MIT. See [LICENSE](LICENSE).
