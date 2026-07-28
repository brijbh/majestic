You are working on the Majestic project:

Local folder:
C:\dev\majestic

Repository:
https://github.com/brijbh/majestic.git

Create this work on a dedicated branch and do not merge it into `main`.

Branch name:

demo/showcase-video

The purpose of this branch is to build a self-contained scripted showcase system for Majestic using fictional repository activity. The showcase must support automated recording into landscape and portrait videos of no more than two minutes.

Before changing files:

1. Inspect the repository.
2. Run:
   - git status
   - git branch --show-current
   - git remote -v
3. Ensure the current working tree is clean.
4. Fetch the latest remote state.
5. Create the branch from the latest `main`.
6. Do not modify, merge into, or push directly to `main`.
7. Do not open or merge a pull request unless separately instructed.

Use:

git switch main
git pull --ff-only origin main
git switch -c demo/showcase-video

If local `main` contains unpublished work or the working tree is not clean, stop and report the situation instead of discarding anything.

# Objective

Build a deterministic showcase mode that demonstrates Majestic’s visual capabilities using fictional dummy data.

The showcase should contain substantial simultaneous activity:

- Branch creation
- Commits
- Pull requests opening
- Review requests
- Comments
- Changes requested
- Approvals
- Checks starting
- Checks passing
- Checks failing
- Fix commits
- Re-running checks
- Merges
- Hotfix activity
- Release creation
- Production deployment

The result must work as:

1. An interactive browser demo
2. A deterministic recording source
3. A landscape video
4. A portrait video

Do not depend on the GitHub API for this demo.

# Permissions
Continue to use the approved permissions as specified in start-prompt.txt.

# Folder placement

Put showcase-specific source, data, scripts and documentation inside a clear top-level folder:

demo/

Suggested structure:

demo/
├── README.md
├── data/
│   ├── showcase-repository.ts
│   ├── showcase-events.ts
│   └── showcase-contributors.ts
├── capture/
│   ├── capture-showcase.mjs
│   ├── encode-video.mjs
│   └── capture-config.ts
├── assets/
├── output/
│   └── .gitkeep
└── scripts/

Application-facing route and components may live under `src/` where architecturally appropriate, but all showcase-only support files must be grouped under `demo/`.

Do not place generated MP4, WebM, PNG frame sequences, or large capture outputs in Git.

Add suitable entries to `.gitignore`.

# Showcase route

Add a dedicated route or query-driven mode such as:

/showcase

or:

/?mode=showcase

Prefer a dedicated route if the application already uses routing.

The route must:

- Load without requiring a repository URL
- Use only bundled fictional data
- Begin automatically
- Offer a restart action
- Support pause and resume
- Support a timeline scrubber where practical
- Support Metro, Retro and combined showcase modes
- Hide unnecessary application controls
- Avoid network requests
- Work consistently every time
- Produce deterministic event timing
- Support landscape and portrait presentation modes
- Expose a clear “recording ready” state for the capture script

Do not let system time, random values or live API results alter the sequence.

Use seeded randomness only when visual variation is necessary.

# Fictional repository

Use a clearly fictional repository such as:

signalworks/orbit-console

Do not invent activity for a real GitHub repository.

Create fictional contributors with stable names, initials and locally generated avatars or original pixel-style portraits.

Avoid using real people’s photographs.

Example contributor set:

- Maya Rao
- Arun Dev
- Leah Chen
- Sam Rivera
- Noor Khan
- Theo Martin

# Duration

Create a master showcase timeline lasting approximately:

90 seconds

Hard maximum:

115 seconds

Leave a small margin below the user’s two-minute requirement.

The complete sequence must have a beginning, development story, climax and closing call to action.

# Suggested timeline

## 0–6 seconds — Opening

- Dark opening screen
- Majestic logo appears
- Tagline:
  “Watch your repository come alive.”
- Fictional repository name appears
- Transition into map

## 6–18 seconds — Network formation

- Main line draws itself
- Development, feature, release and hotfix lines appear
- Stations activate
- Initial trains enter
- Activity feed starts updating

Suggested branches:

- main
- develop
- feature/agent-memory
- feature/search-redesign
- feature/offline-sync
- release/2.4
- hotfix/auth-timeout

## 18–35 seconds — Development burst

Show overlapping activity:

- Multiple commits pushed
- Train carriages added
- Pulses moving along tracks
- Three pull requests opened
- Reviewer assignments
- Comments and review indicators
- One changes-requested event

## 35–53 seconds — Checks and recovery

Show:

- Build running
- Unit tests running
- Integration tests running
- Security scan running
- One pull request passes
- One pull request fails integration tests
- Train stops at red signal
- Fix commit arrives
- Checks rerun
- Signal turns green

## 53–69 seconds — Merge sequence

Show:

- Approved PR moving toward merge
- Junction activation
- Feature train joining main
- Hotfix taking a shorter route
- Multiple merge events
- Main line becoming more active
- Activity feed accelerating

## 69–82 seconds — Release and deploy

Show:

- Release train forming
- Version `v2.4.0`
- Release station activation
- Deployment checks
- Production terminal
- Restrained success animation

## 82–99 seconds — Retro showcase

Transition from Metro to Retro.

Do not simply change colours.

Show:

- Pixel trains
- Terrain
- Buildings
- Signals
- Water or city lights
- Small environmental motion
- A condensed second burst of commits, review and merge activity
- One playful failed-check smoke effect
- One successful deployment arrival

## 99–108 seconds — Closing

Show:

MAJESTIC

Live Git Activity Transit Map

Watch your repository come alive.

Call to action:

Enter a public GitHub repository

Secondary option:

View the live demo

Also show:

- Public GitHub repositories only
- No account
- No API key
- No telemetry
- 100% client-side

Keep the final frame visible long enough to read.

# Event model

Create a deterministic event list using explicit offsets.

Example shape:

type ShowcaseEvent = {
  id: string
  atMs: number
  type: ShowcaseEventType
  payload: Record<string, unknown>
}

Example events:

- repository.loaded
- branch.created
- commit.pushed
- pull-request.opened
- review.requested
- review.comment-added
- review.changes-requested
- review.approved
- checks.started
- check.completed
- checks.failed
- checks.passed
- pull-request.merged
- release.created
- deployment.started
- deployment.completed
- theme.transition
- camera.focus
- title-card.show
- closing-card.show

Use stable event IDs and exact timing.

The same event sequence must drive both Metro and Retro rendering.

# Activity density

The demo should look busy but remain legible.

At peak activity, show approximately:

- 5–7 active trains
- 4–6 visible branches
- 2–3 simultaneous checks
- Several recent feed items
- Multiple moving pulses
- At least one queue or bottleneck
- At least one failed and recovered flow
- At least two merge junction events

Avoid visual chaos.

Prioritize important events.

# Landscape mode

Target:

1920 × 1080

Composition:

- Wide central transit map
- Compact left legend
- Right-side train inspector and activity feed
- Bottom status strip where useful
- Map remains the visual focus
- Safe margins for video platforms
- No content touching the outer 40 pixels
- Avoid tiny unreadable text

# Portrait mode

Target:

1080 × 1920

Do not crop the landscape interface.

Create a dedicated portrait composition:

- Compact logo and repository status at top
- Tall map area
- Camera follows active trains
- Fewer visible branch lines at one time
- Larger trains and station markers
- Selected-train card below map
- Activity feed below or overlaid in a compact form
- Shortened labels
- Vertical transitions between map regions
- Final CTA centred inside safe margins

The portrait experience must be intentionally designed.

# Camera and choreography

Add deterministic camera cues.

Support events such as:

- Focus feature branch
- Pan to review station
- Zoom on failed check
- Follow merge junction
- Pan to release terminal
- Pull back to show full network
- Transition into Retro scene

Camera movement must be smooth and predictable.

Avoid motion sickness:

- No rapid zooms
- No shaking
- No abrupt direction reversals
- No excessive parallax

# Audio

Do not require audio for the demo to work.

If adding audio support:

- Keep it disabled by default
- Use only original or properly licensed assets
- Keep audio optional
- Do not block video generation if audio is absent

Do not spend significant scope on sound.

# Recording automation

Create a reproducible capture workflow.

Preferred tools:

- Playwright for browser control
- FFmpeg for encoding

Use existing dependencies when available.

Add only necessary development dependencies.

The capture workflow should:

1. Start or connect to the Vite production preview server.
2. Open the showcase route.
3. Select the requested orientation.
4. Set the exact viewport.
5. Wait for fonts and assets.
6. Wait for the application’s recording-ready signal.
7. Start the deterministic sequence.
8. Capture the full animation.
9. Produce an intermediate recording or frame sequence.
10. Encode the final output.
11. Save generated files under `demo/output/`.
12. Exit cleanly.

Provide scripts such as:

pnpm demo:showcase
pnpm demo:capture:landscape
pnpm demo:capture:portrait
pnpm demo:capture:all

Where practical, also support:

pnpm demo:capture:metro
pnpm demo:capture:retro

Do not require a paid recording service.

Do not upload the videos anywhere.

# Video outputs

Expected local output names:

demo/output/majestic-showcase-landscape.mp4
demo/output/majestic-showcase-portrait.mp4

Optional:

demo/output/majestic-showcase-landscape.webm
demo/output/majestic-showcase-portrait.webm

Generate poster frames:

demo/output/majestic-showcase-landscape-poster.png
demo/output/majestic-showcase-portrait-poster.png

Do not commit these generated outputs unless separately instructed.

# Encoding

Aim for:

- H.264 MP4
- 30 fps minimum
- 60 fps when practical and stable
- yuv420p pixel format for compatibility
- High visual quality
- Reasonable file size
- No more than 115 seconds
- No accidental browser chrome
- No mouse cursor unless choreographed deliberately

Document the FFmpeg requirement.

If FFmpeg is not present, detect that and provide a clear installation-independent error message. Do not modify system PATH or install global software without approval.

# Visual quality

This is a product demonstration, not a technical test fixture.

The demo must showcase:

- Beautiful track drawing
- Smooth train movement
- Meaningful station states
- Merge junctions
- Active signals
- Metro glow
- Original Retro pixel art
- Activity feed motion
- Selected train details
- Fullscreen presentation
- Clear closing CTA

Do not accept:

- Plain SVG circles moving on straight lines
- Placeholder boxes
- Generic admin-dashboard styling
- Static screenshots masquerading as animation
- The same scene merely recoloured for Retro
- Text too small for video
- Fake real repository information

# Reuse

Reuse the existing Majestic:

- Transit model
- Event scheduler
- Metro renderer
- Retro renderer
- Animation primitives
- Design tokens
- Panels
- Icons
- Logo
- Existing demo data structures where appropriate

Do not fork or duplicate the full application inside `demo/`.

The showcase should be an orchestration layer over the real application.

# Accessibility and controls

The showcase route should still include:

- Pause
- Resume
- Restart
- Reduced-motion handling
- Escape from fullscreen
- Keyboard-operable controls

For automated recording, expose a query parameter that forces normal animation even when the machine reports reduced motion, for example:

/showcase?recording=1

Only use this override in recording mode.

# Query parameters

Support useful deterministic parameters such as:

/showcase?orientation=landscape
/showcase?orientation=portrait
/showcase?theme=metro
/showcase?theme=retro
/showcase?theme=both
/showcase?autoplay=1
/showcase?recording=1
/showcase?duration=108000

Validate all parameter values.

Use safe defaults.

# Tests

Add tests for:

- Event ordering
- Event uniqueness
- Duration remains below 115 seconds
- Deterministic timeline generation
- Query parameter parsing
- Landscape mode selection
- Portrait mode selection
- Theme mode selection
- Restart behaviour
- Camera cue sequencing
- No live network dependency in showcase mode
- Capture configuration
- Output filename generation

Do not create brittle frame-by-frame snapshot tests.

# Documentation

Create:

demo/README.md

It must document:

- What the showcase is
- Why it exists
- Fictional-data statement
- How to run it interactively
- Available URL parameters
- How to capture landscape video
- How to capture portrait video
- FFmpeg requirement
- Where generated outputs are stored
- Why outputs are ignored by Git
- Troubleshooting
- Known limitations

Also update the main README with a brief section linking to the showcase documentation.

# Branch protection and delivery

All work must remain on:

demo/showcase-video

Do not merge into `main`.

Do not rebase or rewrite `main`.

Do not force-push.

At completion:

1. Run:
   - pnpm lint
   - pnpm typecheck
   - pnpm test
   - pnpm build
2. Run the showcase interactively.
3. Run at least one landscape capture.
4. Run at least one portrait capture, if FFmpeg is available.
5. Check the generated video durations.
6. Check the real video dimensions.
7. Confirm the demo makes no GitHub API requests.
8. Confirm generated media is ignored by Git.
9. Commit the work to `demo/showcase-video`.
10. Push only this branch:

git push -u origin demo/showcase-video

Do not create or merge a pull request.

# Commit guidance

Use meaningful commits such as:

feat(demo): add deterministic showcase timeline
feat(demo): add showcase route and playback controls
feat(demo): add portrait and landscape choreography
feat(demo): add automated video capture workflow
docs(demo): document showcase and recording process

Do not create empty commits.

# Completion report

Provide:

1. Branch name
2. Current commit hash
3. Whether the branch was pushed
4. Files and modules created
5. Showcase duration
6. Landscape resolution
7. Portrait resolution
8. Themes demonstrated
9. Event types included
10. Commands to run the interactive showcase
11. Commands to capture both videos
12. Generated output paths
13. Lint result
14. Type-check result
15. Test result
16. Build result
17. Capture result
18. Known limitations
19. Confirmation that nothing was merged into `main`
20. Exact command the user could later use to inspect the branch

Final reminder:

This branch is experimental demo work.

Do not merge it into `main`.
Do not push changes to `main`.
Do not create a pull request unless separately requested.