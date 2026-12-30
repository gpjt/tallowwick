# Deploying Tallowwick

This guide covers a systemd installation of Tallowwick with nginx and
Google sign-in. See [wwwad-core’s deployment guide](https://github.com/gpjt/wwwad-core/blob/main/docs/DEPLOY.md)
for the requirements shared by all sites.

**Adding a site to an existing WWWAD installation?** Check that port
8769 is free and the shared nginx configuration includes
`/etc/nginx/wwwad/*.conf`. Skip to [Installing](#installing). Leave
the shared server configuration, service account and existing access
lists in place.

The template's installation procedure was tested on Arch Linux. The
Debian and Ubuntu setup commands and standalone certificate procedure
remain untested by the template authors.

## What you need

- A Linux host with systemd and sudo access.
- DNS and HTTPS for `tallowwick.gpjt.dev`. Every proxy must preserve the
  host name and pass the WebSocket upgrade for `/ws` and `/voice`.
- A Google account to configure sign-in.

## Site settings

| | |
|---|---|
| Address | `https://tallowwick.gpjt.dev` |
| Folder | `/opt/tallowwick` |
| Service | `tallowwick`, from `deploy/tallowwick.service` |
| Port | 8769, on `127.0.0.1` |
| Settings | `/etc/wwwad/tallowwick.env` |
| Who may join in | Google accounts except those in `/etc/wwwad/blocked.txt` |
| nginx | `/etc/nginx/wwwad/tallowwick.conf`, from `deploy/nginx.conf` |
| Public pictures | `/opt/tallowwick/static/pictures/` served by nginx at `/static/pictures/` |

One wwwad-core process serves the page, the WebSocket and sign-in.
The version is pinned in `package.json`. The development preview uses
port 8780 and serves pictures itself. Keep every folder listed in
`place.json` under `static` public and readable by nginx. Keep the
music source in `assets/` outside those folders.

## Who can join

Anyone can watch. Anyone with a Google account can join in, chat and
use voice unless the account is on the shared `/etc/wwwad/blocked.txt`.
Edit that file once to block or unblock an account across every site
that uses it. Custom avatars are off. Bots still need a key in the
[bot list](#bots). Leave `/etc/wwwad/allowed.txt` intact for sites that
still use it.

**Keep the service journal private.** Arrival lines include a visitor's
chosen name and Google email address, even on an allowlist. Inspect the
log locally and never paste it into chat or a bug report.

To block an account, find the relevant arrival by time and name, then
add the exact Google address on its own line. Leave dots in place.

```
sudo journalctl -u tallowwick --since "2 hours ago" --no-pager | grep 'arrived$'
sudoedit /etc/wwwad/blocked.txt
```

Each site reads changes on the next connection. Existing visitors can
stay until they disconnect. To apply a block immediately in Tallowwick,
restart its service. This briefly disconnects everyone in Tallowwick.
Sessions in other sites continue until they reconnect there.

```
sudo systemctl restart tallowwick
```

Blocked accounts can still watch. A block applies to just that account.
If the file is missing or unreadable, nobody can join with Google.

## Setting up a new machine

It needs `git`, Node 22 or later, `uv` and nginx. On Debian or Ubuntu:

```
sudo apt update
sudo apt install -y git nginx curl
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs
curl -LsSf https://astral.sh/uv/install.sh | sudo env UV_INSTALL_DIR=/usr/local/bin sh
```

On Arch Linux:

```
sudo pacman -S --needed git nginx nodejs npm uv
sudo systemctl enable --now nginx
```

A user for the server to run as, and a folder for settings. The user's
home must not be under `/home`, which the service is not allowed to
see:

```
sudo useradd --system --create-home --home-dir /var/lib/wwwad --shell /usr/sbin/nologin wwwad
sudo mkdir /etc/wwwad
```

(On Arch the shell is `/usr/bin/nologin`.)

nginx, set up to pass requests on as the server needs (the `Host`
header unchanged, the WebSocket upgrade, long timeouts). This replaces
the configuration the package installed, keeping a copy:

```
sudo cp /etc/nginx/nginx.conf /etc/nginx/nginx.conf.orig
sudo curl -fsS -o /etc/nginx/nginx.conf https://raw.githubusercontent.com/gpjt/wwwad-core/main/deploy/nginx.conf
sudo mkdir -p /etc/nginx/wwwad
sudo nginx -t && sudo systemctl reload nginx
```

On Debian and Ubuntu, change that file's `user` line first, as the file
itself says.

## Installing

1. **Install the code, build the page and prepare the server.**

   ```
   sudo git clone https://github.com/gpjt/tallowwick.git /opt/tallowwick &&
   sudo chown -R wwwad:wwwad /opt/tallowwick &&
   sudo -u wwwad -H bash -c "cd /opt/tallowwick && npm ci --omit=dev && npm run build && uv sync --project node_modules/wwwad-core/server --no-dev"
   ```

2. **Google sign-in.** Follow wwwad-core's `docs/SIGN-IN-SETUP.md`,
   Part 2 ("a deployed site"):
   `node_modules/wwwad-core/docs/SIGN-IN-SETUP.md`, or
   [on GitHub](https://github.com/gpjt/wwwad-core/blob/main/docs/SIGN-IN-SETUP.md).
   It walks through Google's console and ends with a client ID and a
   client secret. The redirect address to give Google is:

   ```
   https://tallowwick.gpjt.dev/auth/google/callback
   ```

3. **Settings.** The secrets are typed or pasted at prompts that do
   not show them, straight into the file. They are never put in the
   repository, and never given to a coding agent.

   ```
   read -r -p "Google client ID: " CID
   ```

   ```
   read -rs -p "Google client secret: " CSECRET && echo
   ```

   Run the next block once for a fresh installation. It writes the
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

   Wait a few seconds for the server to start, then check its log.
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

   If an upstream proxy handles HTTPS, route the public name there
   and skip the certificate commands below.

   For a standalone host serving ports 80 and 443 directly, install
   Certbot on Debian or Ubuntu with

   ```
   sudo apt install -y certbot python3-certbot-nginx
   ```

   On Arch Linux use

   ```
   sudo pacman -S --needed certbot certbot-nginx
   ```

   Then request the certificate and configure HTTPS.

   ```
   sudo certbot --nginx -d tallowwick.gpjt.dev
   ```

## Checking it

From anywhere:

```
curl -s -o /dev/null -D - https://tallowwick.gpjt.dev/ | head -5
curl -s -o /dev/null -D - https://tallowwick.gpjt.dev/auth/google/login | grep -i '^location'
```

The first should answer `200` with `text/html`. The second should name
`accounts.google.com`, with your site's address in `redirect_uri`.

On the server, check the picture directly and through the public site.

```
curl -sS -o /dev/null -w '%{http_code}\n' http://127.0.0.1:8769/static/pictures/interstice.webp
sudo -u wwwad -H bash -c 'cd /opt/tallowwick && node node_modules/wwwad-core/scripts/static.cjs check https://tallowwick.gpjt.dev'
```

Expect `404` on port 8769 because nginx serves the pictures. The public
check should report `ok`, `image/webp`, identical bytes and a `304` on
the second request.

Then in a browser:

1. The page loads and you are walking in Market lane.
2. "Sign in with Google", then "Join in": choose a name and a colour.
3. Open the site in a second browser, or on a phone, and see yourself;
   say something.
4. Look for an engraving of stairs in the Interstice doorway behind the
   fruit stall. If the violet arch stays there, check the picture above.
   Walk through and press Back to return.
5. On a phone: walk, look, and open the chat.

If signing in fails, see core's `docs/SIGN-IN-SETUP.md`. Inspect the
server log privately.

```
sudo journalctl -u tallowwick -n 50
```

## Updating

**First update from the embedded picture?** Follow
[Moving the picture to nginx](#moving-the-picture-to-nginx) first.

```
sudo -u wwwad -H bash -c "cd /opt/tallowwick && git pull --ff-only && npm ci --omit=dev && npm run build && uv sync --project node_modules/wwwad-core/server --no-dev" &&
sudo systemctl restart tallowwick
```

`npm ci` empties `node_modules`, which takes the server's Python
environment with it; that is why `uv sync` runs every time, and why the
service is restarted. A restart drops everyone for a few seconds. Pages
reconnect by themselves, but visitors should reload to get the new client.

After a few seconds, check the log and repeat [Checking it](#checking-it).

```
sudo journalctl -u tallowwick -n 20 --no-pager
```

When only the page has changed (`package.json` and `place.json`
untouched), this is enough, with no restart:

```
sudo -u wwwad -H bash -c "cd /opt/tallowwick && git pull --ff-only && npm run build"
```

Replacing a picture at the same path only needs a pull.

### Switching an existing installation to the shared blocklist

**Completed on virtua on 30 December 2026.** After deploying `b0fd4ce`,
Giles confirmed that the service was using `/etc/wwwad/blocked.txt`
and signed in with a Google account outside the former allowlist.
Bert was behind the bar. Routine updates can skip this switch.

First run the full update above with the original allowlist in place.
Core `55b4e5f` supports both policies. An older server may fail to start
with the new setting. This one-time procedure assumes Tallowwick's
original shared allowlist path. Only Tallowwick's settings change.
Check the shared file before switching. If it is missing, confirm the
path with the other sites before creating an empty file as in step 3
of [Installing](#installing).

```
sudo -u wwwad test -f /etc/wwwad/blocked.txt &&
sudo -u wwwad test -r /etc/wwwad/blocked.txt &&
sudo grep -Fxq 'WWWAD_ALLOWED_EMAILS=/etc/wwwad/allowed.txt' /etc/wwwad/tallowwick.env &&
sudo sed -i 's|^WWWAD_ALLOWED_EMAILS=/etc/wwwad/allowed\.txt$|WWWAD_BLOCKED_EMAILS=/etc/wwwad/blocked.txt|' /etc/wwwad/tallowwick.env &&
sudo systemctl restart tallowwick
```

Wait a few seconds. Check the current run of the service.

```
systemctl is-active tallowwick
sudo journalctl -u tallowwick "_SYSTEMD_INVOCATION_ID=$(systemctl show -p InvocationID --value tallowwick)" --no-pager -o cat |
  grep -Eo 'Tallowwick: (anyone with a Google account may join in, but for those listed in /etc/wwwad/blocked\.txt|listening on http://127\.0\.0\.1:8769/)'
```

Expect `active`, the message naming the blocklist, and the listener on
port 8769. Try joining with an account outside the former allowlist.
To restore the previous policy, reverse the setting and restart before
rolling back to an older server.

```
sudo sed -i 's|^WWWAD_BLOCKED_EMAILS=/etc/wwwad/blocked\.txt$|WWWAD_ALLOWED_EMAILS=/etc/wwwad/allowed.txt|' /etc/wwwad/tallowwick.env &&
sudo systemctl restart tallowwick
```

### Moving the picture to nginx

On the existing installation with HTTPS handled upstream, let nginx
serve the WebP while the old page still has its embedded copy. If the
installed nginx file has local changes, merge the new location into it
instead of replacing it. Keep any local TLS settings.

```
sudo -u wwwad -H git -C /opt/tallowwick pull --ff-only &&
sudo cp /opt/tallowwick/deploy/nginx.conf /etc/nginx/wwwad/tallowwick.conf &&
sudo nginx -t && sudo systemctl reload nginx
```

Check nginx directly before changing the server settings.

```
curl -fsS -o /dev/null -D - -H 'Host: tallowwick.gpjt.dev' http://127.0.0.1/static/pictures/interstice.webp | grep -iE '^HTTP|^content-type|^accept-ranges'
```

Expect `200`, `image/webp` and `Accept-Ranges: bytes`. A 403 usually
means nginx cannot read the picture or traverse a parent folder.
Only after that check passes, edit the existing settings.

```
sudoedit /etc/wwwad/tallowwick.env
```

Set this once, leaving the other settings in place.

```
WWWAD_SERVE_STATIC=no
```

Now run the full [update](#updating) above, including the dependency
install and restart. For future changes to the folders in `place.json`,
compare the nginx configuration with the blocks generated on the host.

```
sudo -u wwwad -H bash -c 'cd /opt/tallowwick && node node_modules/wwwad-core/scripts/static.cjs nginx'
```

To switch back to the site's own file server, remove
`WWWAD_SERVE_STATIC=no`, restart Tallowwick and check that port 8769
returns 200 for the picture before removing the nginx location and
reloading nginx. See `node_modules/wwwad-core/docs/STATIC.md`.

## Mouse controls

**Verified in production on 22 December 2026.** After deploying
`793b2a4`, the owner confirmed that dragging turns the view, a plain
click leaves the pointer free, and clicking the Four Lutes' sign
opens the music credits.

## Keyboard controls and joining in

**Verified in production on 30 December 2026.** The full update to
`cbdadd9` brought in core `081245f` and walk `a6aa1fd` with custom
avatars still off. After the restart, the owner confirmed that visitors
can still walk with W A S D and use the mouse as before. The arrow keys
now turn and tilt the view. The **Join in** and **You** panels matched
apart from the button labels. The service log showed the owner signing
in and out.

**Eye contact and microphone continuity verified on 30 December 2026.**
The update to `b0fd4ce` included core `55b4e5f` and walk `59b59ac`.
In two browsers on the live site, Giles confirmed that eye contact
felt natural and the microphone stayed on through a character change.
Custom avatars remain disabled.

After an update to the visitor code, check with two browsers. Stand two
metres apart on flat ground facing one another with both views level.
The taller visitor should see the other's eyes slightly below centre
and the shorter one slightly above. In **You**, change name and robe
colour while speaking. The camera should follow the new character's
height and the microphone should resume without a second press.

## Voice

**Verified in production on 22 December 2026.** The owner confirmed
that two signed-in visitors at `tallowwick.gpjt.dev` could hear each
other through the existing proxies. Both microphones started off.
The stereo direction, twelve-metre fade and mix beside the lutes and
inside the pub passed the listening check at `d0d03fa`.

**Wall and floor effects deployed on 28 December 2026.** The full
update to `ad9b5e8` brought in core `a740d69`. The owner confirmed
the service logs and accepted the settings after a [live listening
trial](VOICE-BETWEEN-DECISIONS.md#live-listening-results). The existing
nginx configuration, sign-in settings and Bert service stayed unchanged.

The first voice deployment needs the full [update](#updating), including
the new server and a restart. The server reads the twelve-metre radius
from `place.json` at startup. The existing nginx `location /` covers
both WebSockets. The HTTPS proxy must also pass upgrades for `/voice`.
No extra port is needed.

After startup, check the service log.

```
sudo journalctl -u tallowwick -n 30 --no-pager | grep -i voice
```

Expect `voice is on: heard within 12 m, at most 4 voices to a listener`.
Then visit over HTTPS from two devices in different rooms, ideally a
desktop with headphones and a phone. Sign in and join in on each. Check
that both microphones start off. Switch the loudspeaker on for both,
then enable one microphone. Check the other device hears the voice
on the correct side, fading as they walk apart and silent by twelve
metres. Swap roles. Check the mix by the lutes and in the pub.

If voice fails, look in the browser's Network tab for a second WebSocket
at `/voice` that stays open while listening. If it drops immediately,
check both proxies. Keep the ticket in the query string private. See
`node_modules/wwwad-core/docs/VOICE.md` for the settings and traffic.

## Bots

A bot is a separate program that joins in as a visitor: a character
that stands or walks somewhere and answers when spoken to
(wwwad-core's `docs/BOTS.md`). Nothing about a bot is kept in this
repository. Your part, as the site's owner, is a list of the bots you
let in, one `Name: key` line each, and a setting that names it.

Only run this block when first enabling a list. Tallowwick's production
server already has one. It reads changes to the existing list
automatically, so adding another entry needs no restart.

```
sudo touch /etc/wwwad/tallowwick-bots.txt
sudo chown root:wwwad /etc/wwwad/tallowwick-bots.txt
sudo chmod 640 /etc/wwwad/tallowwick-bots.txt
echo "WWWAD_ALLOWED_BOTS=/etc/wwwad/tallowwick-bots.txt" | sudo tee -a /etc/wwwad/tallowwick.env > /dev/null
sudo systemctl restart tallowwick
```

A bot's own instructions say how to add its line.

## Taking it down

```
sudo systemctl disable --now tallowwick
sudo rm /etc/systemd/system/tallowwick.service /etc/nginx/wwwad/tallowwick.conf
sudo systemctl daemon-reload
sudo nginx -t && sudo systemctl reload nginx
```

The folder `/opt/tallowwick` and the settings in `/etc/wwwad/` are left
for you to remove.
