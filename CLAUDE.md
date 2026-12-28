# Apply Saathi

Open-source Chrome extension (Manifest V3, should also work in Edge) that fills job application forms and attaches the right resume, so each application takes about 1 minute instead of 10–15.

## Hard rules

- **Never auto-submit.** The user always reviews the form and clicks Submit.
- **Data stays in the browser only** (`chrome.storage`). No server, no accounts, no analytics.
- **Never commit real personal data**, resumes, phone numbers or salary figures.

## Supported hiring sites

- First: Greenhouse, Lever, Ashby
- Later: Workday

## India-focused fields

- Current and expected CTC
- Notice period, last working day, notice buyout
- Relocation
- Work authorization / visa sponsorship by country

## Stack

- TypeScript
- Angular for the profile/tracker UI
- Plain TypeScript content scripts for form filling
- One adapter per hiring site, so contributors can add more

## Testing

Tests run against saved sample HTML forms with fake data.

## Not in v1

- Auto-submit
- LinkedIn/Naukri automation
- CAPTCHA handling
- AI-written answers

## Build order

1. Job finder + shortlist from public Greenhouse/Lever/Ashby job board APIs
2. Extension autofill for Greenhouse and Lever
3. Ashby, then Workday
4. Gmail reply tracking

## Workflow

Work on feature branches and open PRs. Don't push straight to `main`.
