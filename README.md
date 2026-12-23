# OAuth Approval Atlas

**How long until your users can connect?**

Some providers approve your OAuth app in minutes. Others take months and a paid security audit. OAuth Approval Atlas tells a developer building an AI agent which one they're dealing with, before they promise a launch date.

Built by Manan Ranka for the Composio APM Integrations take-home.

- **App (no sign-in):** https://mananranka217.github.io/oauth-approval-atlas/
- **Live version with the AI agent (free claude.ai sign-in):** https://claude.ai/artifact/XQMZ7sPZgUBDGmvXKmckkJ
- **Product memo:** https://claude.ai/artifact/PeYXEfBxQCbtx3gEQgKxpR

---

## The problem

Before an AI agent can act in a user's Gmail, Slack or HubSpot, the developer usually has to register an OAuth app with that provider and sometimes get it reviewed. Every provider has different rules, and the docs rarely say how long it will take or what will block you. Teams find out late, usually right before a launch.

The docs mostly exist. What's missing is the **shape of the journey**: which step makes you wait three weeks, which one quietly caps you at 25 customers, and which one turns "add Gmail" into an annual security audit.

## What it does

| Feature | What the developer gets |
|---|---|
| **Launch planner** (first screen) | Pick your apps, say what your agent needs from each, set a launch date. You get a timeline with ranges and confidence levels, on track / at risk / won't make it, and what to do about it. |
| **Branch on what the agent needs** | Gmail: sign-in only, send email, or read mail. Slack: post and act, or read history. HubSpot: up to 25 customers, or more. Each choice changes the review path and the timeline. |
| **Fastest path first** | Every guide starts with "Do you need your own OAuth app yet?" All six apps have a Composio-managed app, so you can launch today while your own approval runs in parallel. |
| **Guides with checklists** | Steps you can tick off, each tagged with who does it (agent or you) and where the claim comes from. |
| **Let the agent draft it** | One click drafts the paperwork reviewers ask for: scope justifications, a privacy policy section, a demo video script, or a reply to a rejection. |
| **Live research** | Type any app outside the library and an agent researches it on the web and writes a guide in the same format. |
| **Shareable plans** | "Copy link to this plan" reopens the same apps, choices and date. |
| **Feedback loop** | Developers report how long approval really took, so real data replaces estimates over time. |

## The library

| App | Difficulty | Until any customer can connect | Confidence |
|---|---|---|---|
| GitHub | Easy | Same day | High |
| Notion | Easy | Same day | High |
| Slack | Medium | Same day (post and act) to 4–10 weeks (read history) | High / Low |
| HubSpot | Medium | Same day (up to 25 customers) to 1–3 months (more) | High / Low |
| Zoom | Hard | 2–9 weeks | Low |
| Google (Gmail) | Very hard | Same day (sign-in) to 1–3 months (read mail) | High / Medium |

The six were chosen for range, from no review at all to a paid annual audit, so the format is tested against every kind of approval path.

## How we know what we know

Every claim carries one of four labels:

- **Seen on live form:** an agent opened the provider's real setup page and saw it.
- **Official docs:** stated in the provider's documentation or changelog.
- **Community reports:** developer forums. Real, but anecdotal.
- **Estimate:** our judgment where nothing official exists.

Every timeline carries a confidence level (high, medium or low), and every guide shows when it was last checked and whether the provider changed its rules recently.

### What the agent actually tried (22 Dec 2026)

An agent opened each provider's "create an app" page in a real browser and stopped before creating anything, because registering credentials is a step a person should approve.

| App | Got to | What it found |
|---|---|---|
| GitHub | The form | The form allows up to 10 redirect URIs, matching GitHub's current OAuth app docs. An earlier note said the docs allowed one; that mixed up OAuth apps with GitHub Apps and is corrected. |
| Notion | The form | Setup has moved to app.notion.com Developer tools, with a new token-expiry setting. |
| Google | Blocked | The Cloud console is locked until the account has 2-step verification. |
| Slack, Zoom, HubSpot | Sign-in | Each needs a provider account first. |

Two of six attempts found something the documentation got wrong or left out.

## How it's built

- **One self-contained page** (`index.html`): HTML, CSS and plain JavaScript, with no build step and no framework.
- **Guide data** lives inline in the page as a JavaScript array (`LIB`), plus maps for timelines by use case (`PATHS`), Composio-managed status (`MANAGED`) and recent rule changes (`CHANGES`).
- **Two deployments, one file.** The same `index.html` runs in both places:
  - **GitHub Pages** (static, no sign-in): planner, guides, checklists and share links. The three AI features link to the live version.
  - **Claude artifact** (live): adds live research of any app and the drafting buttons (`sample` with web search), plus shared storage for agent-written guides and approval-time reports (`db`).
  - The page detects where it's running and switches mode by itself.
- Plans and checklist progress are saved in the viewer's own browser.

### Run the AI agent on GitHub Pages with your own key

On the GitHub Pages version, live research and the drafting buttons can run with your own Anthropic API key. Setup takes about two minutes:

1. In the planner, click **"Turn on · 2 min"** (or "Add your Anthropic API key" anywhere it appears).
2. **Get a key:** the window links straight to the Anthropic Console. Click *Create key* and copy it. New accounts need a few dollars of credit.
3. **Paste it:** the key is checked the moment you paste it. If something's wrong, the message says what to fix.
4. **Try it:** one click on "Research Pipedrive" or "Draft for Gmail" shows the agent working.

Tick **Remember on this device** to keep the key in this browser; otherwise it's forgotten when the tab closes. "Forget my key" removes it at any time.

How it works: the page calls `https://api.anthropic.com/v1/messages` straight from your browser (using Anthropic's browser-access header) with the `web_search` tool turned on for research. The key never goes to this site or to GitHub. Requests use your API credits, so use a key you can revoke, ideally a separate one with a spending limit. Guides you research this way are saved in your browser only.

### Run it locally

Open `index.html` in a browser. It runs in static mode, the same as GitHub Pages.

## Scope: the focused slice

**Core slice** (what the brief asks for): the launch planner and timeline, six hand-checked guides across every difficulty level, use-case branches per app, managed app vs your own app, agent vs person on every step, evidence labels, live agent research for any app, and the setup attempts and source checks.

**Beyond the slice** (polish, optional): agent drafts of review paperwork, the visual design and animation, the GitHub Pages copy with your own API key and `config.js`, and the walkthrough video. The core works without any of it.

## Key decisions

- **Focus on approval time, not setup steps.** Registering an OAuth app takes minutes almost everywhere. What breaks launch dates is review: security audits, install caps, test-user limits. So the main screen is a launch timeline, and the checklists come second.
- **Same app, different answer.** Gmail for sign-in is same-day; Gmail for reading mail takes months. Each guide branches on what the agent needs, because "how hard is Gmail?" has no single answer.
- **Managed app or your own.** Every guide says when [Composio's managed OAuth app](https://docs.composio.dev/toolkits/managed-auth) gets users connecting this week, and when you need your own app (your brand on the consent screen, custom scopes, enterprise rules). Teams can launch on the managed app while their own review runs.
- **Agent vs. person on every step.** Agents can write the OAuth code, pick minimal scopes and draft review paperwork. Domain verification, demo videos, legal sign-off and paid audits need a person. Each step says which.
- **Labelled evidence.** Every claim is marked as seen on a live form, official docs, community reports or estimate, with a confidence level on each timeline.
- **Six deep guides, plus live research for anything else.** Six hand-checked guides cover every difficulty level, from GitHub to Gmail. The agent writes guides for any other app on demand, and they're labelled as agent-written.
- **One static file, two deployments.** GitHub Pages works for anyone with no sign-in. The claude.ai version runs the agent at no cost to the visitor.

## Limitations

- **No app was taken through approval.** The setup attempts stopped before submitting for review: approvals take weeks, and some need paid audits. Approval times come from provider docs and public reports, not our own submissions.
- **Timelines are ranges, not promises.** Where providers don't publish review times, ranges come from forum reports and are marked low or medium confidence.
- **Agent-written guides aren't human-reviewed.** They cite sources, but they can be wrong. Unknown apps are refused rather than invented.
- **Rules change.** Five of the six hand-researched providers have changed their rules since 2025. Each guide shows the date it was last checked.
- **Running the agent:** the claude.ai version needs a free sign-in. On GitHub Pages it needs your own Anthropic API key with credit, and that path was tested against a stand-in API, not the real one.
- **No credentials are stored or committed.** Keys stay in the visitor's browser.

## What's next

1. **Week 1:** sandbox accounts per provider, so the agent can run each setup end to end and record every screen.
2. **Week 2:** agent-draft the 100 most-connected toolkits, with a person reviewing the 20 hardest first.
3. **Week 3:** monthly re-checks that flag rule changes before customers hit them.
4. **Week 4:** replace estimates with medians from real reports.

**North star:** % of planned integrations that go live inside the range the tool predicted.

**Paired with precision:** the median width of predicted ranges. A tool that predicts "1–6 months" for everything would score well on coverage alone, so ranges should get narrower over time without coverage dropping.

---

Manan Ranka · [LinkedIn](https://www.linkedin.com/in/mananranka/)

## Configuration

All settings live in [`config.js`](config.js): model, API endpoint, API version, web search tool version, searches per app, output limits, the live-version link and the key-signup link. Edit the file and push, and the page picks up the change. If `config.js` is missing, the page falls back to the same defaults built into `index.html`.

To route calls through your own proxy (for example, to keep a server-side key), point `apiUrl` at it. Never put an API key in `config.js`: it's served publicly.

