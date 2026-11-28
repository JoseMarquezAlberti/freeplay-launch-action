// Freeplay Launch GitHub Action: on a push or pull request, send the built game to Freeplay Launch (the account's paid report or
// recheck for this game if it has one, else its free check), write the result to the job summary and to one pull request comment.
// Never fails the job unless fail-on: fix-first. A thin client: the check itself runs on freeplays.site (src/client.ts, the same client as freeplay-launch-mcp).
import fs from 'node:fs';
import path from 'node:path';
import { checkGame, config, formatReport, LaunchClientError, portalVerdicts, withRef, type CheckResult, type Config } from './client';

const input = (name: string, def = '') => (process.env[`INPUT_${name.replace(/ /g, '_').toUpperCase()}`] || def).trim();
const appendFile = (envKey: string, text: string) => { const f = process.env[envKey]; if (f) fs.appendFileSync(f, text); };
const setOutput = (k: string, v: string) => appendFile('GITHUB_OUTPUT', `${k}<<__FPL__\n${v}\n__FPL__\n`);
const log = (s: string) => process.stdout.write(s + '\n');
const warn = (s: string) => log(`::warning title=Freeplay Launch::${s.replace(/\r?\n/g, '%0A')}`);
const MARK = '<!-- freeplay-launch-check -->';

function markdownFor(c: Config, r: CheckResult): { md: string; result: string } {
  const head = '### Freeplay Launch check\n\n';
  if (r.kind === 'needs_human') return { result: 'needs-person', md: `${head}One step for a person first: a free check is started in the browser (an "I am human" box), once per check.\n\n1. Open **[Start the free check](${r.link})** (signed in with the account that owns this token), check the name, tick the box and press "Next: upload your build". Nothing needs uploading there.\n2. Re-run this workflow: it sends the build to that check.\n\nA full report (with rechecks) runs from here with no extra step: ${withRef(c, '/create#buy')}` };
  if (r.kind === 'refused') return { result: 'refused', md: `${head}${r.message}${r.link ? ` ${r.link}` : ''}` };
  if (r.kind === 'waiting') return { result: 'waiting', md: `${head}${r.message.replace(/get_report \S+/, 'the report page')}\n\n[Open the report](${r.link})` };
  if (r.row.status === 'failed' || !r.report) return { result: 'error', md: `${head}The check could not finish. ${r.problem || 'A test machine failed on our side; we have been told.'}\n\n[Open the report](${r.link})` };
  const open = portalVerdicts(r.report).filter(v => !v.access || v.access === 'open');
  const fixFirst = open.some(v => v.verdict !== 'pass');
  return { result: fixFirst ? 'fix-first' : 'ready', md: head + formatReport(r.report, { game: r.row.game, link: r.link, buyLink: withRef(c, '/create#buy'), markdown: true }).replace(/^Full report: (\S+)$/m, '[Open the full report]($1)') };
}

async function comment(md: string) {
  const ev = process.env.GITHUB_EVENT_PATH, repo = process.env.GITHUB_REPOSITORY, gh = input('github-token'), api = process.env.GITHUB_API_URL || 'https://api.github.com';
  if (!ev || !repo || !gh || input('comment', 'true') !== 'true') return;
  let pr: number | undefined; try { const e = JSON.parse(fs.readFileSync(ev, 'utf8')); pr = e.pull_request?.number ?? (e.issue?.pull_request ? e.issue.number : undefined); } catch { return; }
  if (!pr) return;
  const H = { Authorization: `Bearer ${gh}`, Accept: 'application/vnd.github+json', 'User-Agent': 'freeplay-launch-action', 'Content-Type': 'application/json' };
  const body = JSON.stringify({ body: `${MARK}\n${md}` });
  try {
    const list = await fetch(`${api}/repos/${repo}/issues/${pr}/comments?per_page=100`, { headers: H }).then(x => (x.ok ? x.json() : [])) as any[];
    const mine = list.find(x => typeof x.body === 'string' && x.body.startsWith(MARK));
    const res = mine ? await fetch(`${api}/repos/${repo}/issues/comments/${mine.id}`, { method: 'PATCH', headers: H, body }) : await fetch(`${api}/repos/${repo}/issues/${pr}/comments`, { method: 'POST', headers: H, body });
    if (!res.ok) warn(`Could not write the pull request comment (${res.status}). Give the job "permissions: pull-requests: write", or set comment: false.`);
  } catch { warn('Could not write the pull request comment.'); }
}

async function main() {
  const token = input('token') || process.env.FREEPLAY_TOKEN || '';
  if (token) { process.env.FREEPLAY_TOKEN = token; log(`::add-mask::${token}`); }
  const c = config('gh_action', 'freeplay-launch-action');
  const failOn = input('fail-on', 'never');
  const ws = process.env.GITHUB_WORKSPACE || process.cwd();
  const buildPath = path.resolve(ws, input('build-path'));
  let md: string, result: string;
  try {
    const r = await checkGame(c, { path: buildPath, game: input('game') || undefined, mode: (input('mode', 'auto') as any), waitS: Math.round(Number(input('wait-minutes', '20')) * 60) || 1200,
      humanHint: 'Then re-run this workflow: it sends the build to that check.', onProgress: (m) => { log(m); } });
    ({ md, result } = markdownFor(c, r));
    if (r.kind === 'done' || r.kind === 'waiting') { setOutput('report-id', r.kind === 'done' ? r.row.id : r.id); setOutput('report-url', r.link); }
  } catch (e) {
    result = 'error';
    md = `### Freeplay Launch check\n\n${e instanceof LaunchClientError ? e.message : 'Something went wrong on our side. Please try again later.'}`;
    if (e instanceof LaunchClientError && (e.code === 'no_token' || e.code === 'bad_token')) md += `\n\nAdd your token as a repository secret named FREEPLAY_TOKEN (Settings > Secrets and variables > Actions) and pass it as \`token: \${{ secrets.FREEPLAY_TOKEN }}\`.`;
  }
  setOutput('result', result);
  appendFile('GITHUB_STEP_SUMMARY', md + '\n');
  log(md.replace(/\*\*/g, ''));
  await comment(md);
  if (failOn === 'fix-first' && result === 'fix-first') { log('::error title=Freeplay Launch::A portal open to everyone says Fix first (fail-on: fix-first).'); process.exitCode = 1; }
  else if (result === 'error' || result === 'refused' || result === 'needs-person') warn(`Result: ${result}. The job is not failed by this action (fail-on: ${failOn}).`);
}
main().catch(() => { warn('Something went wrong on our side. The job is not failed by this action.'); });
