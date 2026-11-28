# Freeplay Launch check (GitHub Action)

Check your browser game against CrazyGames, Poki and Playgama on every push and pull request.

The action sends your built game to [Freeplay Launch](https://freeplays.site/create?ref=gh_action). The game is played on a phone and a desktop, and the result goes to the job summary and to one pull request comment that is updated on each run:

- a verdict for each portal: CrazyGames, Playgama, Poki and freeplays.site ("Ready" or "Fix first", with the reason)
- the problems to fix, each with how to fix it
- the link to the full report

It never fails your build unless you ask it to (`fail-on: fix-first`). It is our own check against each portal's published rules: guidance, not a portal's decision.

## Setup (one file)

1. Sign in at [freeplays.site/me/launch](https://freeplays.site/me/launch?ref=gh_action) and press **Create a token**.
2. In your repository: Settings > Secrets and variables > Actions > New repository secret, named `FREEPLAY_TOKEN`.
3. Add `.github/workflows/freeplay-launch.yml`:

```yaml
name: Freeplay Launch
on: [push, pull_request]
permissions:
  contents: read
  pull-requests: write
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      # build your game here, for example: npm ci && npm run build
      - uses: JoseMarquezAlberti/freeplay-launch-action@v1
        with:
          build-path: dist
          token: ${{ secrets.FREEPLAY_TOKEN }}
          # fail-on: fix-first
```

## Inputs

| Input | Default | What it is |
|---|---|---|
| `build-path` | (required) | The built game folder holding `index.html`, or a `.zip` / `.tar.gz` of it. Up to 60 MB. |
| `token` | (required) | Your token, from a secret. |
| `game` | folder or repo name | The game's name. |
| `mode` | `auto` | `auto`: a paid report or recheck for this game if your account has one, else a free check. `free` or `paid` to choose. |
| `fail-on` | `never` | `fix-first` fails the job when a portal open to everyone says Fix first. |
| `wait-minutes` | `20` | How long to wait for the result. |
| `comment` | `true` | Write the result as a pull request comment. |

Outputs: `result` (`ready`, `fix-first`, `waiting`, `needs-person`, `refused`, `error`), `report-id`, `report-url`.

## Free checks and paid reports

- **Free check**: three a month, one a day: the verdicts and the top 3 problems. A person starts each free check once, in the browser (an "I am human" box). From a workflow, the summary links to that step; then re-run the workflow and the build is sent to that check.
- **Full report and rechecks**: every problem, what each portal requires, store text, and rechecks. Each new build checked uses one recheck (the same file again is free). These run from the workflow with no extra step. [See the full report](https://freeplays.site/create?ref=gh_action).

## What is sent

Only the folder you name (links inside it are not followed), zipped, up to 60 MB. The upload from a free check is deleted as soon as its check is done. This action is a small client: the check runs on freeplays.site. We use AI in Freeplay Launch, and each portal makes its own decision.

Using an AI coding agent? The same check is an MCP server: [freeplay-launch-mcp](https://github.com/JoseMarquezAlberti/freeplay-launch-mcp). Questions: hello@freeplays.site

MIT license.
