# Helping Giles deploy Tallowwick

The maintained deployment is `tallowwick.gpjt.dev`. Read
[the deployment guide](DEPLOY.md) before starting. PythonAnywhere was
a throwaway proof of concept. Keep [the trial record](PYTHONANYWHERE.md).
Exclude that instance from updates, monitoring and release checks.

- Keep the [shared privacy page](https://wwwad.gpjt.dev/privacy.html)
  linked from `src/80-visitors.js`. If a change affects what Tallowwick,
  core or a bot keeps, logs, stores in the browser or sends elsewhere,
  flag it to the owner before deployment so the page and its date can
  be updated in `wwwad.gpjt.dev/pages/privacy.md`. See
  `node_modules/wwwad-core/docs/PRIVACY.md`. After footer changes,
  check the link on a phone beside sign-in and again after joining
  with one watcher present.
- **You will usually not be on the machine.** The commands run in the
  owner's shell on their server, typed by them.
  Give one step at a time, each command in a command block, say what
  it should print, and wait for them to tell you what happened.
- **Follow the guide in order.** If a step fails, ask for the relevant
  error with private data removed. Have Giles inspect the logs locally.
- **Push first.** The guide clones the owner's repository, so what is
  not pushed is not deployed.
- Giles wants one blocklist across the public sites on virtua. Use
  `WWWAD_BLOCKED_EMAILS=/etc/wwwad/blocked.txt`. Preserve its entries
  and the separate bot list. The old production allowlist was deleted.
- **Never ask to see a secret**, the API token included, and never ask
  for a command's output when that output would show one. The guides'
  commands write secrets to files without showing them; keep it so.
- **Where a guide says something is untried or not known, say so** to
  the owner before they rely on it, and if a step turns out wrong,
  correct the guide in the same piece of work.
