# Tallowwick handover for the maintainer of gpjt/wwwad-site-template

**The template worked.** An agent new to the project took the courtyard
through to a [live multiplayer town](https://tallowwick.gpjt.dev/) with
several street levels, four interiors, six visitor models and a portal.
Both deployment paths worked. We used the original pinned versions of
`wwwad-core` and `wwwad-walk` throughout.

The README, AGENTS.md and design notes were enough to get started
without reading the parent project's design document. Please keep the
courtyard plan, the example of steps drawn as treads and walked as a
slope, and the rule about inspecting a changed route before recording
a new expectation. All three paid off as the town grew.

This report compares [our untouched template copy](https://github.com/gpjt/tallowwick/tree/2656349efaabb010f1766daf70981985e624a372b3f17d770dd058a9564f3f56)
with [the deployed revision](https://github.com/gpjt/tallowwick/tree/e6211a072a3dc37528003020de405961b11d76f612fc1e23b2c6066bfed289e4).
Check whether the template has moved on since that copy.

## What I'd change first

| Where | Recommended change | Why it matters |
| --- | --- | --- |
| README and AGENTS.md | Explain the missing sign-in button next to the first preview URL. Require a check on the actual preview before reporting sign-in ready. | The automated presence test passed while everyone on our preview was stuck in watcher mode. |
| AGENTS.md | Build before running a screenshot or walking route after an edit. | Both tools read the last built HTML. A stale build can make an edit appear to have no effect. |
| `src/60-portal.js` | Check both sides of the portal trigger. | Putting a street behind the template doorway made it possible to enter the portal through the back wall. |
| `docs/DEPLOY.md` | Give owners of an existing installation a clear place to start. | The one-time setup replaces the main nginx configuration. An additional site needs only its own files. |

## Sign-in and visitor appearances

Suggested text for the quick start, beside the first URL in the README.

> Without Google sign-in settings the server lets everyone explore as a
> watcher and the page hides the sign-in button. The presence test uses
> its own server and a stand-in for Google.
>
> For local sign-in, open the exact host and port registered with Google.
> If the callback is `http://127.0.0.1:8780/auth/google/callback`, use
> `http://127.0.0.1:8780/`. Using `localhost` needs its own callback.
> A LAN address works for exploring. For sign-in on a configured remote
> development machine, forward the port over SSH and open the registered
> loopback address in your browser.

Link to Part 1 of `wwwad-core/docs/SIGN-IN-SETUP.md` and also to the
sections after Part 2 covering the keys, allowed emails and verification.
Our preview server reported `sign_in: false`. The owner confirmed sign-in
on a configured local server at the registered loopback address.

**Test character changes with two joined visitors.** Changing colour
reconnects the visitor. The server draws a fresh random alias and colour
for watchers each time. That looked like a one-change delay when we tried
it in a signed-out incognito window. In a three-session check, a joined
observer received all 12 chosen colours correctly while a watcher saw
random colours, including repeats. The owner confirmed the result after
joining in the incognito window.

The visitor ID can also change on reconnect. Use the seed passed to
`dress` for variation within a visit, such as blink timing. For a character
tied to a swatch, use the cleaned colour in both the portrait and `dress`.

## Building and reviewing a scene

The unchanged template passed the full suite with Node 25.6.0,
npm 11.8.0 and an existing Playwright Chromium installation.
npm 11 warned about the `allow-git` setting intended for npm 12.
A note beside the installation instructions could reassure readers
that this warning didn't prevent installation or testing.

Add this sequence to the screenshot example in AGENTS.md. Run it from
the site folder after editing the scene.

```bash
npm run check
npm run shot -- '{"shots":[{"place":0,"out":"shots/start.jpg"}]}'
```

For changes to collision or floors, also run the walking routes.

```bash
npm run test:walk
```

**Visitor previews.** Include a small screenshot example using
`__dbg.drawVisitors` with `"cfg":{"manual":true,"server":null}`. A failed
connection otherwise cleared our sample visitors between pictures.
[Tallowwick's visitor checks](https://github.com/gpjt/tallowwick/blob/e6211a072a3dc37528003020de405961b11d76f612fc1e23b2c6066bfed289e4/test/avatars.json)
show six visitors from both sides and under different lighting, and
check that the portrait changes with the swatch and survives a rename.

**Arrival points.** In `src/90-walk.js`, derive `start` from the first
`PLACES` entry if they should always match. Convert heading from degrees
to radians. In the header of `src/40-scene.js`, distinguish the arrival
and test coordinates in `test/site.cjs` from the walking routes in
`test/walk.json`. Keep `PLACES` and the server's `place.json` arrivals
in sync. Check applicable spawn, presence and portal fixtures when a
destination moves.

### Three useful walking examples

Our [route file](https://github.com/gpjt/tallowwick/blob/e6211a072a3dc37528003020de405961b11d76f612fc1e23b2c6066bfed289e4/test/walk.json)
contains 146 walks and one check behind the portal. The shared walker
handled the bridge, underpasses, gallery and sunken yard without changes.

1. **Over and under a bridge.** Our first attempt to start under the
   gallery put the visitor nine metres up against a railing. The default
   chooses the highest floor. Use `"under":0` for a street-level picture
   or `__dbg.walk([14,-24],[9,-24],undefined,0)` for a route starting
   below the bridge. Test the rail above and both abutments below.
2. **Through a doorway.** With a body radius of 0.38 m, a 1.60 m opening
   gives the visitor's centre 0.84 m of lateral travel. Test an angled
   approach, a collision with the jamb and a return walk to the correct
   level. Opening four interiors changed four old expectations. We
   inspected the thresholds and kept checks on closed doors and walls.
3. **Behind a portal.** The courtyard ends at the doorway, so the original
   upper bound on distance works there. In a larger scene, require
   `out >= 0` as well for both the sign and the crossing. See
   [the approach check](https://github.com/gpjt/tallowwick/blob/e6211a072a3dc37528003020de405961b11d76f612fc1e23b2c6066bfed289e4/src/60-portal.js#L229-L238)
   and the route named “behind Amagasa on Lantern Row”.

### Performance and assets

- Give an example of recording draw calls and triangles from the
  screenshot tool at a fixed viewpoint. Measure transfer size, time
  to a usable view and frame rate on a named device when available.
  A phone-sized browser running in software tells us about layout.
- Distinguish readiness from rendering. One local run reported ready at
  0.2 s and wrote its first picture at 3.1 s, including shader compilation,
  shadows and capture. For a large paving texture, requesting CPU
  rasterisation with `willReadFrequently` reduced the time to the first
  picture from about 12 seconds to about three in subsequent local runs.
  Viewpoints varied, so treat this as a profiling lead.
- Document one end-to-end route for a texture or model. `build.mjs`
  copies no assets, the pinned server returns 404 for arbitrary asset
  paths, and the screenshot harness serves HTML for requests to the
  site's origin. The published-page tests also check requested hosts.
  Cover serving, testing, deferred loading, caching, compression and
  attribution. We used generated geometry and canvas textures throughout,
  so we didn't test external model or texture delivery.

## Deployment results and guide edits

### PythonAnywhere

The owner completed steps 1–8 of `docs/PYTHONANYWHERE.md` on a new US
account. The build produced a 286,924-byte HTML file, the same size as
the local build. The owner verified watcher access, reloaded with
Google sign-in configured, and signed in on a PC and a Galaxy Z Fold6.
The owner reported smooth performance on that phone. Lower-end phones,
updates, bots and longer-term account limits remain untested here.

- In step 1, mention that the username and site name can be the same.
  The repeated directory name prompted a question. This also confirms
  the instructions work with a site name other than `courtyard`.
- In step 2, warn that installing Node 22 with nvm can take a few minutes.
- In step 8, give each interactive credential prompt its own command
  block, followed by a third block to write the settings. This worked
  well when pasting one block at a time. Use the same layout in the
  self-hosting guide.

### Existing systemd and nginx installation

The owner installed the site on Arch Linux. The service and local nginx
route each returned HTTP 200 and 286,924 bytes. The public page matched
the local build byte for byte. A fresh Chromium session entered walk
mode, connected as a watcher and showed the sign-in button. We also
verified the Google redirect and callback address.

**The owner completed the public acceptance test** on a PC and phone.
Google sign-in, mutual visibility, chat, character changes, travel to
Amagasa and returning with the browser's Back button all worked.

- Add an entry point for an existing installation. Check for a free port
  and use it in the site's settings and nginx configuration. Leave the
  shared configuration and existing access lists intact. Distinguish
  the production port from the local preview port.
- Test the service on loopback, then nginx with the site's public Host
  header, then the public URL. Check the redirect destination and callback
  without asking the owner to share the full login URL or credentials.
- Keep the limits of the test explicit. DNS and HTTPS were already in
  place. We didn't exercise fresh machine setup, the standalone
  certificate procedure or the Debian and Ubuntu installation steps.

### Keep the template generic

In the status paragraph of `docs/DEPLOY.md`, retain the tested platform
and the untried steps. Remove the count of other sites and the account
of how the authors handle HTTPS. No credentials were found in the files
we reviewed. The concern is how much a reader can infer about an
individual deployment by combining comments and testing history.

## For the wwwad-core maintainer

Please pass these findings upstream. They apply to the pinned revision
[`8420e98`](https://github.com/gpjt/wwwad-core/tree/8420e98df9d17effc5aea8bdd0936458f3148faa9dd1902d9e4035bded7058ff).
The shared project's `CLAUDE.md` already points to decision 24 on keeping
details of the owner's machine out of shared repositories.

- **`docs/DEPLOY.md`** — Review the opening history, front web server
  section and service account setup. Remove personal attribution, the
  list of repositories, VM configuration history and account migration
  details. Keep the explanation of why the service needs a home directory
  visible under `ProtectHome=true`.
- **`deploy/nginx.conf`** — Describe when the example uses an HTTP listener
  and where TLS must terminate. Check the `worker_connections` and
  `gzip_proxied` comments for assumptions about a particular upstream proxy.
- **`docs/SIGN-IN-SETUP.md`** — Retain the tested sign-in scenarios and
  options for sharing OAuth clients. Remove the history of which sites
  the owner added to the same client and when.
- **`docs/PROTOCOL.md`** — The portal menu and link examples work without
  the history of the owner's live domains.

Once the shared edits land, update the template's dependency pin and
lockfile so new sites receive the revised guides.
