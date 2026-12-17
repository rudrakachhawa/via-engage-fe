# Product

<!-- impeccable:product-schema 1 -->

> Written by Claude from the repository on 2026-12-16. Facts marked _(inferred)_ come from code and copy and still need Rudra's confirmation.

## Platform

web

## Users
- Instagram creators and small brands with a professional (business or creator) Instagram account _(inferred)_.
- Their job: turn comments, DMs and story replies into a private conversation that delivers a link or offer, without answering each one by hand.
- They set an automation up once, check it occasionally, and mostly use the app on a laptop; the people who receive the DMs only ever see Instagram.

## Product Purpose
ezzzDM watches a connected Instagram account and replies automatically: when someone comments a keyword on a post or reel, sends a DM keyword, or replies to a story, ezzzDM can reply publicly to the comment and send a DM with text and link buttons. Success means every keyword gets an instant, on-brand reply and the creator never has to open their inbox to send the same link again.

## Positioning
Confirmed by Rudra (Dec 16 2026): ezzzDM is an Instagram engagement and workflow automation tool, not only an auto-DM tool. Capabilities to present: auto DMs, comment replies, DM replies, lead generation, automatic posting, and an MCP connector so people can post from Claude and other AI assistants (UI mention only for now; not built in via-engage-be).
Safety is a core message: every reply and DM goes through a queue that sends within Meta's rate limits (per-account limiter in the outbound worker), so accounts don't get blocked.

## Operating Context
- Sign in with Google (Firebase). Connect one or more Instagram professional accounts through Instagram's OAuth popup.
- Routes: `/` landing, `/login`, `/privacy-policy`, `/dashboard`, `/automations`, `/automations/[id]` editor, `/posts` (week planner + list), `/posts/new` (composer), `/posts/[id]` (publishing status), `/ig-accounts`, `/guides`, `/contact-us`, `/oauth` (popup callback).
- Production: frontend at ezzzdm.org on Cloudflare Workers (OpenNext), API at api.ezzzdm.org.

## Capabilities and Constraints
- Triggers: `COMMENT` (on a chosen post/reel, with keywords), `DM` (keywords), `STORY_REPLY`.
- Responses: rotating public comment replies, a welcome message with one button (comment flow), an optional "follow before continue" gate with Visit Profile / I'm Following buttons, and a response DM of text plus URL buttons. Image messages are shown but disabled.
- Variables `{first_name}` and `{username}` in reply text.
- Publishing (built Dec 17 2026): post a single image, a carousel (2–10 photos/videos) or a reel to a connected account right away, through Instagram's Content Publishing API. Scheduling (built Dec 17 2026): plan posts up to 7 days ahead; Free schedules 2 days ahead with 3 posts waiting, Pro 7 days with 30 waiting, Growth 7 days unlimited (confirmed by Rudra). Scheduled posts can be rescheduled, re-captioned, posted now or cancelled until they publish; the Posts page has a next-7-days planner. No stories yet. Images are converted to JPEG in the browser; media is stored on the API server only until it is published. Monthly post quota per plan (confirmed by Rudra, Dec 17 2026): Free 15, Pro 150, Growth unlimited. Instagram's own limit is 100 API posts per account per 24 hours.
- Automations can be turned on and off, saved, and deleted. Instagram accounts can be removed, which deletes their automations.
- Not built: analytics (route commented out), settings, pricing, terms page. AI generation is not used anywhere in the backend. Guides were removed from the app navigation on Rudra's request (the /guides route file still exists).
- An automation cannot go live until its trigger's required fields are filled (src/lib/automation-validation.ts).
- Instagram permissions requested: instagram_business_basic, content_publish, manage_messages, manage_comments.

## Brand Commitments
- Name: **ezzzDM** (lowercase "ezzz", uppercase "DM").
- Mark: the navy owl app icon at `public/appIcon.png`.
- Support email: support@ezzzdm.org.

## Evidence on Hand
- No real testimonials, user counts, metrics or customer logos exist. The "Trusted by 2,500+ professionals" line and pravatar faces on the login page are placeholders and must not ship as claims.
- Guide videos: all four guides currently point to the same YouTube id (placeholder).
- Product screenshots: none; the editor's live preview is the best real demonstration of the product.

## Product Principles
1. Show the follower's view: every setting should be visible in the preview the moment it changes.
2. Official and safe: rely on Instagram's official API and say so plainly; never imply growth hacks.
3. Set once, forget it: an automation should be understandable at a glance months later (trigger, keywords, account, on/off).
4. Claim only what exists.

## Accessibility & Inclusion
Target WCAG 2.2 AA: keyboard reachable controls, visible focus, 4.5:1 text contrast, reduced-motion support. _(inferred default; no stated requirement.)_
