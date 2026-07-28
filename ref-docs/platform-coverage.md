# CODEX PROMPT — AUDIT AND COMPLETE ANEKAL PLATFORM COVERAGE

You are continuing development of **ANEKAL**, a universal social preview and metadata generator.

## Project locations

Local folder:

```text
C:\dev\anekal
```

Git repository:

```text
https://github.com/brijbh/anekal.git
```

Work only inside:

```text
C:\dev\anekal
```

Do not modify files outside this folder.

---

# Permission and execution policy

You have permission to perform the following operations inside `C:\dev\anekal` without repeatedly requesting approval:

* Inspect the entire project.
* Read all source and configuration files.
* Modify existing files.
* Create new files and folders.
* Rename files where necessary.
* Remove clearly obsolete or duplicate project files.
* Install project dependencies.
* Run development servers.
* Run formatting.
* Run linting.
* Run type checking.
* Run tests.
* Run production builds.
* Use local Git commands.
* Create a feature branch.
* Stage and commit completed changes.
* Push the branch if Git authentication is already available.
* Open a draft pull request if supported.

You may run commands such as:

```powershell
git status
git branch
git remote -v
git diff
git log --oneline -10
git switch
git checkout
git add
git commit
git push
pnpm install
pnpm add
pnpm add -D
pnpm dev
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Do not:

* Modify anything outside `C:\dev\anekal`.
* Change global Git configuration.
* Force-push.
* Rewrite shared Git history.
* Merge directly into `main`.
* Commit secrets.
* Install system-wide software.
* Delete unrelated user work.
* Deploy to production unless explicitly instructed.

Before making changes, provide one consolidated command briefing that explains:

1. Which commands you expect to run.
2. Why they are required.
3. Which commands modify files.
4. Which commands access the network.
5. Confirmation that all file changes remain inside `C:\dev\anekal`.

After that briefing, continue without asking for approval for every routine command.

---

# Goal

Audit the current ANEKAL implementation and complete the missing platform coverage for **ANEKAL v1.0**.

Some of the requested functionality may already exist.

Do not blindly rebuild components that are already working.

First inspect the implementation, determine what exists, identify gaps, and then complete only what is missing or incomplete.

The final result should be organized, maintainable, consistent, and free of duplicate controls or overlapping functionality.

---

# Product positioning

ANEKAL should be positioned as:

```text
ANEKAL
Universal Social Preview & Metadata Maker
```

Suggested supporting description:

```text
Create one complete metadata package for social networks, messaging apps and collaboration tools.
```

ANEKAL should generate:

* Standard HTML metadata
* Open Graph metadata
* X Card metadata
* Image metadata
* Accessibility metadata
* Optional content-specific metadata where already supported

Do not claim that every platform renders previews identically.

Use this wording where appropriate:

```text
Designed for broad compatibility across major social, messaging and collaboration platforms.
```

Also retain a preview disclaimer:

```text
Previews are representative. Final rendering may vary slightly by platform, device, cache and app version.
```

---

# ANEKAL v1.0 platform coverage

Organize supported platforms into two categories.

## Supported

These platforms are first-class ANEKAL preview targets:

* Facebook
* LinkedIn
* Pinterest
* Mastodon
* Slack
* Apple Messages

For a platform to be listed as **Supported**, ANEKAL should provide:

* A dedicated preview or clearly defined preview component.
* Representative platform-specific card structure.
* Mobile and desktop rendering where meaningful.
* Appropriate title and description truncation.
* Image crop behaviour.
* Platform-relevant validation or guidance where applicable.
* Use of the universal Open Graph data model.

## Compatible

These platforms should be covered by ANEKAL’s generated metadata package but may render differently or use additional platform-specific behaviour:

* WhatsApp
* Telegram
* Discord
* Microsoft Teams
* X / Twitter

For a platform to be listed as **Compatible**, ANEKAL should provide:

* Compatibility coverage through generated metadata.
* A representative preview where practical.
* A clear note that rendering is controlled by the platform.
* Reuse of a shared preview family where appropriate.
* No misleading claim of pixel-perfect support.

For X / Twitter specifically:

* Generate X Card metadata in addition to Open Graph metadata.
* Support `summary_large_image`.
* Support title, description, image and image alt text.
* Allow Open Graph values to be reused.
* Keep the visible product label as `X`.
* It is acceptable to show `X / Twitter` in explanatory compatibility text.

---

# Required audit process

Before implementation, inspect the current codebase and create an internal implementation matrix.

The matrix should include:

| Platform        | Category   | Preview exists | Metadata exists | Validation exists | Mobile mode | Desktop mode | Status |
| --------------- | ---------- | -------------: | --------------: | ----------------: | ----------: | -----------: | ------ |
| Facebook        | Supported  |                |                 |                   |             |              |        |
| LinkedIn        | Supported  |                |                 |                   |             |              |        |
| Pinterest       | Supported  |                |                 |                   |             |              |        |
| Mastodon        | Supported  |                |                 |                   |             |              |        |
| Slack           | Supported  |                |                 |                   |             |              |        |
| Apple Messages  | Supported  |                |                 |                   |             |              |        |
| WhatsApp        | Compatible |                |                 |                   |             |              |        |
| Telegram        | Compatible |                |                 |                   |             |              |        |
| Discord         | Compatible |                |                 |                   |             |              |        |
| Microsoft Teams | Compatible |                |                 |                   |             |              |        |
| X               | Compatible |                |                 |                   |             |              |        |

Use this matrix to determine what must be:

* Preserved
* Improved
* Refactored
* Added
* Removed because it duplicates another feature

Do not expose the matrix as a permanent UI element unless it belongs naturally in documentation.

Include the completed audit matrix in the final implementation report.

---

# Preview toolbar

Review the current preview toolbar.

The main toolbar should remain compact.

Recommended visible items:

```text
All
Facebook
LinkedIn
X
Pinterest
Slack
More
```

The exact visible order may be adjusted to fit the current layout, but X should remain easily accessible because it uses additional metadata.

The `More` menu or panel should contain the remaining platforms, organized by category.

Suggested structure:

```text
Supported
- Mastodon
- Apple Messages

Compatible
- WhatsApp
- Telegram
- Discord
- Microsoft Teams
```

If the current interface can display all platforms cleanly without clutter, a responsive horizontally scrollable toolbar is acceptable.

Do not create multiple independent platform selectors.

There should be one primary platform selector for the preview area.

---

# Mobile and desktop previews

ANEKAL should have exactly one global preview-device selector:

```text
Preview on: Mobile | Desktop
```

Default to:

```text
Mobile
```

This global selector controls every visible social preview.

Do not place additional Mobile/Desktop controls inside individual platform cards.

Do not show redundant device labels that behave like duplicate controls.

Platform cards may visually indicate their layout style, but they should not contain another interactive device toggle.

Mobile mode should generally use:

* Narrower cards
* Compact spacing
* More realistic truncation
* Mobile feed proportions
* Vertical card structures

Desktop mode should generally use:

* Wider cards
* More visible descriptions
* Desktop feed spacing
* Wider collaboration and messaging unfurls

Some platforms may use very similar layouts across both modes. Reuse components where appropriate rather than creating fake visual differences.

---

# Preview component architecture

Audit the current preview components and normalize their architecture.

Prefer a shared normalized preview model such as:

```ts
type SocialPreviewData = {
  title: string;
  description: string;
  pageUrl: string;
  domain: string;
  siteName: string;
  imageUrl: string;
  imageAlt: string;
  contentType: string;
};
```

Each preview component should receive normalized data through props.

Preview components should not independently read form state.

Suggested components:

```text
FacebookPreview
LinkedInPreview
PinterestPreview
MastodonPreview
SlackPreview
AppleMessagesPreview
WhatsAppPreview
TelegramPreview
DiscordPreview
MicrosoftTeamsPreview
XPreview
```

Where platforms have similar rendering, reuse shared internal primitives such as:

```text
FeedCardPreview
MessagingCardPreview
CollaborationUnfurlPreview
FediversePreview
```

Do not duplicate large amounts of card markup and CSS.

Do not over-engineer a universal component if it makes platform-specific behaviour difficult to understand.

---

# Supported platform expectations

## Facebook

Ensure:

* Image-led preview
* Domain or site label
* Title
* Description
* Mobile and desktop variations
* Representative truncation

## LinkedIn

Ensure:

* Professional feed-style card
* Image
* Title
* Domain
* Optional description based on layout
* Wider desktop behaviour

## Pinterest

Implement an article or website Pin-style preview.

Ensure:

* Image emphasis
* Title
* Site or domain
* Portrait-aware or crop-aware presentation
* Clear indication that the universal OG image is used

Do not attempt to replicate Pinterest’s full application interface.

## Mastodon

Implement a Fediverse-style link card.

Ensure:

* Image or thumbnail
* Title
* Description
* Domain
* Compact and expanded layouts where practical

## Slack

Implement a collaboration unfurl.

Ensure:

* Domain or source
* Title
* Description
* Image thumbnail or wide image where appropriate
* Compact desktop unfurl behaviour

## Apple Messages

Implement a Messages-style rich link preview.

Ensure:

* Large image or compact rich-link format
* Title
* Domain
* Mobile-first appearance

Use `Apple Messages` as the visible product name.

---

# Compatible platform expectations

## WhatsApp

Ensure:

* Messaging-card preview
* Image
* Title
* Description
* Domain
* Mobile-first layout

## Telegram

Ensure:

* Website preview structure
* Domain or source
* Title
* Description
* Image
* Compact messaging layout

## Discord

Ensure:

* Embed-style preview
* Source/domain
* Title
* Description
* Image
* Compact collaboration layout

## Microsoft Teams

Ensure:

* Collaboration-card preview
* Title
* Description
* Source/domain
* Image or thumbnail
* Wider desktop behaviour

## X

Ensure:

* X Card preview
* `summary_large_image`
* Title
* Description
* Image
* Domain
* Mobile and desktop variants

Ensure generated metadata includes:

```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="...">
<meta name="twitter:description" content="...">
<meta name="twitter:image" content="...">
<meta name="twitter:image:alt" content="...">
```

When X-specific values are not provided, reuse Open Graph values.

Avoid generating unnecessary duplicate tags when Open Graph fallback is sufficient, but prioritize reliable compatibility.

---

# Metadata output audit

Inspect the current metadata generator.

Confirm that ANEKAL generates the following universal bundle.

## Standard metadata

```html
<title>...</title>
<meta name="description" content="...">
<link rel="canonical" href="...">
```

## Open Graph metadata

```html
<meta property="og:type" content="website">
<meta property="og:url" content="...">
<meta property="og:title" content="...">
<meta property="og:description" content="...">
<meta property="og:image" content="...">
<meta property="og:image:secure_url" content="...">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="...">
<meta property="og:site_name" content="...">
<meta property="og:locale" content="...">
```

Only generate optional image tags when the relevant values are known.

Do not generate empty tags.

## X Card metadata

Generate:

```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="...">
<meta name="twitter:description" content="...">
<meta name="twitter:image" content="...">
<meta name="twitter:image:alt" content="...">
```

Ensure proper escaping.

Ensure no duplicate output sections are created by multiple generators.

---

# Coverage information in the UI

Add a compact and understandable coverage section.

It may appear in one of the following places:

* About ANEKAL
* Generated metadata section
* A small `Platform coverage` popover
* A help panel
* A footer information panel

Recommended copy:

```text
Platform coverage
```

## Supported

```text
Facebook
LinkedIn
Pinterest
Mastodon
Slack
Apple Messages
```

## Compatible

```text
WhatsApp
Telegram
Discord
Microsoft Teams
X
```

Add a concise explanation:

```text
Supported platforms have dedicated previews in ANEKAL.

Compatible platforms are covered by the generated metadata package, but final rendering is controlled by the platform.
```

For X, add:

```text
ANEKAL generates X Card metadata in addition to Open Graph metadata.
```

Avoid a large permanent block that distracts from the editor.

---

# Universal metadata status

In the generated metadata section, add or verify a compact readiness summary such as:

```text
Universal metadata ready

Open Graph
X Cards
Standard HTML
Image metadata
Accessibility metadata
```

This should summarize what ANEKAL generated.

Do not add duplicate download buttons here if the section already contains them.

Keep all code-copy and download actions inside the generated metadata section.

---

# Validation enhancements

Audit current validation and add platform-related checks only where useful.

Potential checks:

* Required Open Graph fields are present.
* Public image URL is valid.
* Image URL uses HTTPS.
* Image dimensions are available.
* Image alt text exists.
* Image is suitable for large-card previews.
* X Card type is configured.
* X-specific values differ from Open Graph values.
* Canonical URL differs from `og:url`.
* Page title is likely to truncate.
* Description is likely to truncate.
* Platform-specific override exists without a base Open Graph value.

Do not create separate warning lists for all eleven platforms if they communicate the same problem.

Group shared issues into one universal validation message.

Example:

```text
The description may be shortened in compact messaging previews.
```

Rather than:

```text
WhatsApp description too long
Telegram description too long
Apple Messages description too long
```

---

# Platform naming

Use these labels consistently:

```text
Facebook
LinkedIn
Pinterest
Mastodon
Slack
Apple Messages
WhatsApp
Telegram
Discord
Microsoft Teams
X
```

Do not use inconsistent combinations such as:

* Twitter in one place and X in another
* iMessage in one place and Apple Messages elsewhere
* MS Teams in one place and Microsoft Teams elsewhere

In explanatory copy, `X / Twitter` may be used once for clarity.

The primary UI label should remain:

```text
X
```

---

# v2.0 roadmap

Document but do not implement the following as part of this task.

## Additional platforms

* Bluesky
* Signal
* Mattermost
* Google Chat
* Reddit
* Tumblr
* LINE
* Viber
* Email-client previews
* Additional Fediverse services

## Additional metadata types

* Product
* Recipe
* Event
* Book
* App
* Audio
* Video
* Player Card
* oEmbed
* Expanded Schema.org
* Platform-specific commerce metadata

Add this roadmap to:

```text
README.md
```

or:

```text
docs/product-decisions.md
```

Suggested wording:

```text
ANEKAL v1.0
Universal website-sharing metadata for major social, messaging and collaboration platforms.

ANEKAL v2.0
Expanded platform support and content-specific metadata profiles.
```

Do not create visible disabled interface controls for all v2.0 items unless the current product already has a restrained roadmap area.

---

# Documentation updates

Update the project documentation to explain:

* ANEKAL’s universal metadata approach.
* Supported versus compatible platforms.
* Why X Cards are generated separately.
* Why platform previews are representative.
* Why rendering may vary.
* v1.0 platform scope.
* v2.0 roadmap.
* The single global Mobile/Desktop selector.
* The shared preview-family architecture.
* The metadata-generation architecture.

Update:

```text
README.md
```

Also update or create:

```text
docs/product-decisions.md
```

Include the finalized v1.0 coverage list.

---

# Testing requirements

Add or update tests for all meaningful changes.

At minimum test:

## Platform configuration

* Every supported platform is registered.
* Every compatible platform is registered.
* No platform appears in both categories.
* Platform labels are consistent.
* X is labelled correctly.

## Preview selection

* Selecting each platform shows the correct preview.
* `All` mode displays the expected previews.
* `More` exposes the expected additional platforms.
* Mobile/Desktop state is global.
* Only one device selector exists.
* Individual cards do not contain duplicate device controls.

## Metadata generation

* Universal Open Graph output exists.
* X Card output exists.
* HTML escaping works.
* Empty optional tags are omitted.
* Image metadata is generated when values exist.
* Image alt text is generated.
* Article metadata continues to work if already implemented.

## Coverage UI

* Supported platforms are listed.
* Compatible platforms are listed.
* Explanatory copy is present.
* X Card explanation is present.

## Regression

* Existing form fields still work.
* Existing image upload still works.
* Existing auto-fix still works.
* Existing code downloads still work.
* Existing URL scanner still works if implemented.
* Local persistence still works.
* No duplicate download controls exist.

---

# Implementation approach

Use this order.

## Step 1 — Inspect

* Inspect current repository structure.
* Identify current platform model.
* Identify existing previews.
* Identify current metadata generators.
* Identify existing tests.
* Identify duplicate or unfinished functionality.
* Produce the implementation matrix.

## Step 2 — Normalize platform configuration

Create or improve a single platform registry containing:

* ID
* Display name
* Category
* Preview component
* Preview family
* Mobile support
* Desktop support
* Metadata requirements
* Toolbar visibility
* More-menu visibility

Avoid hardcoding platform arrays in multiple components.

## Step 3 — Complete previews

* Preserve completed previews.
* Repair incomplete previews.
* Add missing preview components.
* Reuse shared preview primitives.
* Ensure responsive behaviour.

## Step 4 — Complete metadata

* Verify Open Graph output.
* Verify X Card output.
* Remove duplicates.
* Add missing metadata tests.

## Step 5 — Complete coverage UI

* Add Supported and Compatible information.
* Add universal metadata readiness information.
* Keep the interface uncluttered.

## Step 6 — Test and document

* Add tests.
* Run lint.
* Run type checking.
* Run tests.
* Run production build.
* Update documentation.

---

# Git workflow

Create or use a branch named:

```text
feature/platform-coverage-v1
```

Do not work directly on `main`.

Before committing:

1. Format the project.
2. Run linting.
3. Run type checking.
4. Run tests.
5. Run the production build.
6. Review the complete diff.
7. Confirm no secrets or generated junk are included.

Suggested commit message:

```text
Complete ANEKAL v1 platform coverage
```

Push the branch if authentication is available.

Do not merge into `main`.

Open a draft pull request if supported.

Suggested PR title:

```text
Complete ANEKAL v1 platform coverage
```

The PR description should include:

* Audit findings
* Existing functionality preserved
* Missing functionality added
* Supported platforms
* Compatible platforms
* Preview architecture
* Metadata changes
* Test results
* Known limitations
* v2.0 items intentionally deferred

---

# Final response requirements

When complete, provide:

1. Initial repository findings.
2. Branch used.
3. Completed implementation matrix.
4. Existing features that were preserved.
5. Missing features that were added.
6. Components created.
7. Components modified.
8. Supported-platform previews completed.
9. Compatible-platform previews completed.
10. Metadata-generator changes.
11. Validation changes.
12. Coverage UI changes.
13. Documentation updates.
14. Tests added or updated.
15. Exact commands run.
16. Lint result.
17. Type-check result.
18. Test result.
19. Production-build result.
20. Commit SHA.
21. Push status.
22. Pull-request URL if created.
23. Remaining limitations.
24. Items deferred to ANEKAL v2.0.

Do not claim that a platform is complete unless its preview, registration, metadata behaviour and tests have been verified.

Begin by inspecting `C:\dev\anekal`, providing the consolidated command briefing, and building the implementation audit matrix.
