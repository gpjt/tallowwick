# Deploying Tallowwick

[Tallowwick](https://tallowwick.gpjt.dev/) runs on `virtua`, alongside
other WWWAD sites. Giles runs the server commands. For a normal release,
start at [Updating](#updating), then [Checking it](#checking-it).
See [production checks](#production-checks) for verified releases.
The [PythonAnywhere trial](PYTHONANYWHERE.md) is archived.

## Site settings

| Setting | Production |
|---|---|
| Checkout | `/opt/tallowwick` on `main`, owned by `wwwad:wwwad` |
| Service | `tallowwick`, from [tallowwick.service](../deploy/tallowwick.service) |
| Listener | `127.0.0.1:8769` on the server. Development uses 8780. |
| Environment | `/etc/wwwad/tallowwick.env` |
| People | Shared blocklist at `/etc/wwwad/blocked.txt` |
| Bots | Site-specific keys in `/etc/wwwad/tallowwick-bots.txt` |
| nginx | `/etc/nginx/wwwad/tallowwick.conf`, from [nginx.conf](../deploy/nginx.conf) |
| Pictures | nginx serves `/opt/tallowwick/static/pictures/` at `/static/pictures/` |
| HTTPS | Terminated upstream on a separate VM |

One core process serves the page, sign-in, presence, chat and voice.
Both proxies must preserve the host name and WebSocket upgrades for
`/ws` and `/voice`. Custom avatars are off. Bert runs as a separate
service. Updating the town leaves the bot installation alone.

## Updating

Push the approved changes to GitHub first. Check everything that has
changed since the deployed revision, including any intervening commits.
Documentation alone needs no deployment. If in doubt, check the
installed revision on `virtua` before choosing an update.

```bash
sudo -u wwwad -H git -C /opt/tallowwick log -1 --oneline
```

If `package.json` or `place.json` changed, use the **full update**.
That includes a pin moved solely for a test tool. Keep the lockfile
with its matching `package.json`. For page or static file changes
alone use [Page only](#page-only).

### Full update

Check [static folders](#static-folders) first if their
mapping changed. For a changed systemd unit, install it and reload
systemd **before** the restart. For changed nginx rules, install, test
and reload nginx. The commands are in [steps 4 and 5](#installing-on-a-new-host).

```bash
sudo -u wwwad -H bash -c "cd /opt/tallowwick && git pull --ff-only && npm ci --omit=dev && uv sync --project node_modules/wwwad-core/server --no-dev && npm run build && test -x node_modules/wwwad-core/server/.venv/bin/wwwad-server" &&
sudo systemctl restart tallowwick
```

**Never run `npm ci` here without the sync, build and restart.** It
empties `node_modules`, including the server's Python environment. The
old process may still answer requests from memory even if it cannot
start again. If a step fails, resolve it and check the executable before
restarting. A restart drops visitors for a few seconds. Pages reconnect
automatically. Reload for the new client.

### Page only

For a change confined to the page and its build inputs, with the
installed dependencies and server settings unchanged, rebuild in place.

```bash
sudo -u wwwad -H bash -c "cd /opt/tallowwick && git pull --ff-only && npm run build"
```

If the installed commits differ from the pins, the build stops before
writing anything. Use the full update above. If you see a `NOTE` about
a missing server environment, restore it immediately, before any
restart or reboot.

```bash
sudo -u wwwad -H bash -c "cd /opt/tallowwick && uv sync --project node_modules/wwwad-core/server --no-dev && test -x node_modules/wwwad-core/server/.venv/bin/wwwad-server"
```

In that case finish by rebuilding and restarting the service.

```bash
sudo -u wwwad -H bash -c "cd /opt/tallowwick && npm run build" &&
sudo systemctl restart tallowwick
```

## Checking it

### Service

After a restart, wait a few seconds. **Inspect the journal privately.**
It can contain names and Google email addresses. Confirm the results
without sending logs, cookies, redirect state or voice tickets.

```bash
systemctl is-active tallowwick
sudo journalctl -u tallowwick -n 20 --no-pager
```

Expect `active`, the shared blocklist, the bot list, voice within
12 metres for up to four speakers and a listener on port 8769.
The notice that core leaves the pictures to nginx is expected. On
`virtua`, look for Bert reconnecting. A warning that sign-in is absent
needs investigation.

### Public site

From the checkout on the development machine or server, compare the
freshly built page with the public response. Matching hashes confirm
that the public site is serving this build.

```bash
sha256sum dist/index.html
curl -fsS https://tallowwick.gpjt.dev/ | sha256sum
```

Check that Google sign-in redirects to the right client callback. This
prints the destination host and callback without displaying OAuth state.

```bash
curl -fsS -o /dev/null -w '%{redirect_url}' https://tallowwick.gpjt.dev/auth/google/login |
  node -e 'const u = new URL(require("node:fs").readFileSync(0, "utf8")); console.log(u.hostname, u.searchParams.get("redirect_uri"))'
```

Expect `accounts.google.com` and
`https://tallowwick.gpjt.dev/auth/google/callback`.

Check the picture directly and through the public site on `virtua`.

```bash
curl -sS -o /dev/null -w '%{http_code}\n' http://127.0.0.1:8769/static/pictures/interstice.webp
sudo -u wwwad -H bash -c 'cd /opt/tallowwick && node node_modules/wwwad-core/scripts/static.cjs check https://tallowwick.gpjt.dev'
```

Expect `404` on port 8769. The public check should report `ok`,
`image/webp`, identical bytes and a `304` on the second request.

### Browser

1. Open [the ordinary site](https://tallowwick.gpjt.dev/). Walk from
   Market Lane. Check mouse drag and arrow keys.
2. Sign in with Google and choose **Join in**. Open a second browser,
   join and exchange a message. On a phone, walk, look and open chat.
   Check the privacy link beside sign-in and again after joining with
   a watcher present.
3. Look for an engraving of stairs in the Interstice doorway behind
   the fruit stall. If the violet arch stays there, check the picture.
   Walk through and press Back to return.
4. For tour changes, open [Market Lane](https://tallowwick.gpjt.dev/?tour=clock.arrival)
   and [The procession](https://tallowwick.gpjt.dev/?tour=clock.gallery).
   Turn on sound and replay each by tapping its name. Check the arrows
   and reload on a phone. Press × to return to the shared site.
5. For visitor changes, stand two metres apart on flat ground with both
   views level. The taller visitor should see the other's eyes slightly
   below centre and the shorter one slightly above. Change name and
   colour in **You** while speaking. Check the new eye height and that
   the mic resumes without a second press. See [Voice](#voice) for audio.

If sign-in fails, see `node_modules/wwwad-core/docs/SIGN-IN-SETUP.md`
at the installed version and inspect the server log privately.

## Who can join

Anyone can watch. Anyone with a Google account can join unless blocked.
The shared blocklist replaced the old allowlist, which was deleted.
Keep `WWWAD_BLOCKED_EMAILS=/etc/wwwad/blocked.txt` as the sole email
policy. If this file is missing or unreadable, Google users cannot join.

To block or unblock someone across the sites, look up their arrival
privately. Use the exact Google address on its own line, including dots.

```bash
sudo journalctl -u tallowwick --since "2 hours ago" --no-pager | grep 'arrived$'
sudoedit /etc/wwwad/blocked.txt
```

Each site reads changes on the next connection. Existing visitors can
stay until disconnected. For immediate effect in Tallowwick, restart
its service. This disconnects everyone here briefly. Sessions on other
sites continue until they reconnect there.

```bash
sudo systemctl restart tallowwick
```

## Bots

[Bert Shortmeasure](https://github.com/gpjt/bert-shortmeasure-bot) runs
as `bert.service` from `/opt/bert-shortmeasure-bot` on `virtua`. Follow
his repository for changes to his behaviour, keys and deployment.
Keep the scene independent of individual bots.

The server reads `WWWAD_ALLOWED_BOTS=/etc/wwwad/tallowwick-bots.txt`.
The file has one `Name: key` per line. Changes to this existing list
are read automatically. Keep the keys private. Never copy a whole bot
environment file into a list. See `node_modules/wwwad-core/docs/BOTS.md`.

On a new installation, register Bert first. If his guide hasn't
already set the bot list, add the following line to
`/etc/wwwad/tallowwick.env` and restart the site. Only the initial
configuration of the list requires a restart.

```text
WWWAD_ALLOWED_BOTS=/etc/wwwad/tallowwick-bots.txt
```

## Voice

Check the startup line for `voice is on: heard within 12 m, at most
4 voices to a listener`. Use HTTPS on two devices in separate rooms,
ideally a desktop with headphones and a phone. Join on both. Both
microphones should start off. Turn on both loudspeakers and one mic.
Check direction, distance and the balance with the quartet. Swap
roles. Use the [listening route](VOICE-BETWEEN-DECISIONS.md#listening-trial)
to compare doorways, walls and decks.

For sound menu changes, check the plain address after joining in with
sound on. The menu should show the two volumes and their reset, with
no tuning section. Then open [Tuning](https://tallowwick.gpjt.dev/?sound=tune).
Check that the section opens expanded with its controls, **Reset tuning**
and **Copy settings as JSON**. Move a tuning control and reload. Its
original site value should return. See [setting the mix](../README.md#tuning-the-sites-mix).

If voice fails, look in the browser's Network tab for a second
WebSocket at `/voice` that stays open while listening. Keep the ticket
in the query string private. Check both proxies and see
`node_modules/wwwad-core/docs/VOICE.md`.

## Static folders

Keep [place.json](../place.json) and [nginx.conf](../deploy/nginx.conf)
in sync. Everything under each listed folder is public. Leave `assets/`
and `audition/` out. Compare the host configuration with the blocks
generated from the proposed mapping before deploying it.

```bash
node node_modules/wwwad-core/scripts/static.cjs nginx
```

When a location changes, make the new file and nginx rule available
before a page depends on them. Preserve any host-specific settings.
Check nginx on `virtua` after installing the rule.

```bash
curl -fsS -o /dev/null -D - -H 'Host: tallowwick.gpjt.dev' http://127.0.0.1/static/pictures/interstice.webp | grep -iE '^HTTP|^content-type|^accept-ranges'
```

Expect `200`, `image/webp` and `Accept-Ranges: bytes`. A 403 usually
means nginx cannot read the picture or traverse a parent folder.
See `node_modules/wwwad-core/docs/STATIC.md` for alternative setups.

## Installing on a new host

**Skip this section on the existing installation.** The site was
deployed on Arch Linux with a shared nginx and HTTPS upstream.
For a blank machine follow the [core deployment guide](https://github.com/gpjt/wwwad-core/blob/main/docs/DEPLOY.md#setting-up-the-machine-once)
at the chosen revision for the shared service user, settings directory,
Node 22 or later, Git, uv and nginx. Check that port 8769 is free and
nginx includes `/etc/nginx/wwwad/*.conf`. Preserve existing sites, shared
configuration and lists. A standalone TLS setup was never tried here.

1. **Install the code, prepare the server and build the page.**

   ```
   sudo git clone https://github.com/gpjt/tallowwick.git /opt/tallowwick &&
   sudo chown -R wwwad:wwwad /opt/tallowwick &&
   sudo -u wwwad -H bash -c "cd /opt/tallowwick && npm ci --omit=dev && uv sync --project node_modules/wwwad-core/server --no-dev && npm run build"
   ```

2. **Google sign-in.** Follow Part 2 of
   `node_modules/wwwad-core/docs/SIGN-IN-SETUP.md` for a deployed site.
   Give Google this redirect address.

   ```
   https://tallowwick.gpjt.dev/auth/google/callback
   ```

3. **Settings.** Enter the client ID and secret on the host. The
   secret prompt hides the input. Keep both out of Git and chat.

   ```
   read -r -p "Google client ID: " CID
   ```

   ```
   read -rs -p "Google client secret: " CSECRET && echo
   ```

   Run the next block only for a fresh installation. It replaces the
   settings file and generates a new session secret.

   ```
   F=/etc/wwwad/tallowwick.env
   sudo touch "$F"
   sudo chown root:wwwad "$F"
   sudo chmod 640 "$F"
   echo "PORT=8769" | sudo tee $F > /dev/null
   echo "WWWAD_PUBLIC_URL=https://tallowwick.gpjt.dev" | sudo tee -a $F > /dev/null
   echo "WWWAD_GOOGLE_CLIENT_ID=$CID" | sudo tee -a $F > /dev/null
   echo "WWWAD_GOOGLE_CLIENT_SECRET=$CSECRET" | sudo tee -a $F > /dev/null
   echo "WWWAD_SESSION_SECRET=$(python3 -c 'import secrets; print(secrets.token_urlsafe(32))')" | sudo tee -a $F > /dev/null
   echo "WWWAD_BLOCKED_EMAILS=/etc/wwwad/blocked.txt" | sudo tee -a $F > /dev/null
   echo "WWWAD_SERVE_STATIC=no" | sudo tee -a $F > /dev/null
   unset CID CSECRET
   ```

   Reuse the shared blocklist. On a new machine, create it once if
   missing. An empty list lets all Google accounts join. A site with
   Google sign-in needs exactly one of `WWWAD_BLOCKED_EMAILS` and
   `WWWAD_ALLOWED_EMAILS`.

   ```
   if ! sudo test -e /etc/wwwad/blocked.txt; then
     sudo touch /etc/wwwad/blocked.txt &&
     sudo chown root:wwwad /etc/wwwad/blocked.txt &&
     sudo chmod 640 /etc/wwwad/blocked.txt
   fi
   sudo -u wwwad test -f /etc/wwwad/blocked.txt &&
   sudo -u wwwad test -r /etc/wwwad/blocked.txt &&
   echo "Shared blocklist is readable"
   ```

4. **The service.**

   ```
   sudo cp /opt/tallowwick/deploy/tallowwick.service /etc/systemd/system/
   sudo systemctl daemon-reload
   sudo systemctl enable --now tallowwick
   ```

   Wait a few seconds for the server to start, then check its log privately.
   The first entry from systemd can appear before the server is ready.

   ```
   sudo journalctl -u tallowwick -n 20 --no-pager
   ```

   The log should say `listening on http://127.0.0.1:8769/` and should
   not carry a warning that no sign-in is set up. Expect a line saying
   anyone with a Google account may join except those on the blocklist.
   This server leaves `/static/pictures/` to nginx. Step 5 installs the rule.

5. **Install the site’s nginx configuration.** Test the configuration
   before reloading nginx.

   ```
   sudo cp /opt/tallowwick/deploy/nginx.conf /etc/nginx/wwwad/tallowwick.conf
   sudo nginx -t && sudo systemctl reload nginx
   ```

6. **Reconnect the services.** Point the upstream HTTPS proxy at this
   nginx host. If this host will run Bert, see [Bots](#bots) for
   registration and installation. Then follow
   [Checking it](#checking-it). Skip the bot checks on a site without bots.

## Production checks

These are dated observations. See [package.json](../package.json) for
the library pins in the checkout. The latest commit on GitHub can be
ahead of the deployed code.

| Date | Site commit | Verified |
|---|---|---|
| 2 January 2027 | `36984cd` | Full update with core `c8f8e23`. Both public addresses matched the build. Google redirect and portal picture checks passed. Giles confirmed startup, the ordinary menu without tuning, the expanded controls at `?sound=tune` and reverb returning to 0.15 on reload. |
| 1 January 2027 | `f1e802c` | Full update with core `47b8c79` and walk `6ef3ccb`. The public page matched the build, the Google redirect and picture checks passed, and Giles confirmed startup, both replayable tours and the return to ordinary play, including on a phone. |
| 31 December 2026 | `bb6d88c` | Giles checked the shared privacy link on desktop and mobile. |
| 30 December 2026 | `b0fd4ce` | Shared blocklist, sign-in outside the former allowlist, Bert present, eye contact and mic continuity through a character change. |
| 30 December 2026 | `cbdadd9` | W A S D and mouse unchanged, arrow keys turn and tilt the view, Join in and You agree. |
| 28 December 2026 | `ad9b5e8` | [Wall and floor acoustics](VOICE-BETWEEN-DECISIONS.md#live-listening-results) accepted in two browsers. |
| 22 December 2026 | `d0d03fa` | Voice passed through both proxies. Direction, distance, the mix by the lutes and the pub were checked by ear. |
| 22 December 2026 | `793b2a4` | Drag turns the view, click leaves the pointer free, and the musicians' sign opens the credits. |
| 21 December 2026 | `b81de29` | Giles confirmed deployment of the [hourly clock incident](DESIGN.md#a-municipal-incident) and synchronised Four Lutes. |

The [earlier guide](https://github.com/gpjt/tallowwick/blob/021bb2b/docs/DEPLOY.md)
records the one-off picture and blocklist migrations and the original
machine setup notes. Both migrations are complete. The old allowlist
no longer exists.
