# Putting the site on the internet

How to run this site on a machine of your own, at a name of your own,
with Google sign-in so that you choose who may join in.

The general account is wwwad-core's `docs/DEPLOY.md`
(`node_modules/wwwad-core/docs/DEPLOY.md` after `npm install`, or
[on GitHub](https://github.com/gpjt/wwwad-core/blob/main/docs/DEPLOY.md)):
what a deployed site is and what the web server in front of it must do.
This note is its steps with this site's names. It is written for the
template as it comes, called `courtyard`, at `courtyard.example.org`,
on port 8780. **Change those three to your own throughout**, here and
in the two files in `deploy/`.

Status: written for the template in December 2026. The steps are the
ones four other sites are deployed by, on Arch Linux, with the names
changed. Two parts have **not** been tried by the template's authors:
the Debian and Ubuntu lines under "Setting up the machine", and the
certificate in step 5 (their machine gets `https` another way). If one
of them fails, the tool's own documentation is the authority.

## What you need

- A Linux machine that the internet can reach on ports 80 and 443, on
  which you can use `sudo`. A small virtual server is plenty.
- A name for the site whose DNS you control, pointed at that machine:
  `courtyard.example.org`.
- A Google account, to make the sign-in client.

## What it is

| | |
|---|---|
| Address | `https://courtyard.example.org` |
| Folder | `/opt/courtyard` |
| Service | `courtyard`, from `deploy/courtyard.service` |
| Port | 8780, on `127.0.0.1` |
| Settings | `/etc/wwwad/courtyard.env` |
| Who may join in | `/etc/wwwad/allowed.txt` |
| nginx | `/etc/nginx/wwwad/courtyard.conf`, from `deploy/nginx.conf` |

One process serves everything: the page, the WebSocket and sign-in. It
is wwwad-core's server, which `npm ci` fetches at the commit
`package.json` names. nginx stands in front of it and provides `https`.

## Setting up the machine, once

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

1. **The code, the page and the server.** Use your own repository's
   address:

   ```
   sudo git clone https://github.com/<you>/<your-site>.git /opt/courtyard
   sudo chown -R wwwad:wwwad /opt/courtyard
   sudo -u wwwad -H bash -c "cd /opt/courtyard && npm ci --omit=dev && npm run build && uv sync --project node_modules/wwwad-core/server --no-dev"
   ```

2. **Google sign-in.** Follow wwwad-core's `docs/SIGN-IN-SETUP.md`,
   Part 2 ("a deployed site"):
   `node_modules/wwwad-core/docs/SIGN-IN-SETUP.md`, or
   [on GitHub](https://github.com/gpjt/wwwad-core/blob/main/docs/SIGN-IN-SETUP.md).
   It walks through Google's console and ends with a client ID and a
   client secret. The redirect address to give Google is:

   ```
   https://courtyard.example.org/auth/google/callback
   ```

3. **Settings.** The secrets are typed or pasted at prompts that do
   not show them, straight into the file. They are never put in the
   repository, and never given to a coding agent.

   ```
   read -r -p "Google client ID: " CID
   read -rs -p "Google client secret: " CSECRET && echo
   F=/etc/wwwad/courtyard.env
   echo "PORT=8780" | sudo tee $F > /dev/null
   echo "WWWAD_PUBLIC_URL=https://courtyard.example.org" | sudo tee -a $F > /dev/null
   echo "WWWAD_GOOGLE_CLIENT_ID=$CID" | sudo tee -a $F > /dev/null
   echo "WWWAD_GOOGLE_CLIENT_SECRET=$CSECRET" | sudo tee -a $F > /dev/null
   echo "WWWAD_SESSION_SECRET=$(python3 -c 'import secrets; print(secrets.token_urlsafe(32))')" | sudo tee -a $F > /dev/null
   echo "WWWAD_ALLOWED_EMAILS=/etc/wwwad/allowed.txt" | sudo tee -a $F > /dev/null
   unset CID CSECRET
   sudo chown root:wwwad /etc/wwwad/courtyard.env
   sudo chmod 640 /etc/wwwad/courtyard.env
   ```

   Then the people who may join in, one Google account's address to a
   line, starting with your own. The server reads this file again
   whenever it changes:

   ```
   sudoedit /etc/wwwad/allowed.txt
   sudo chown root:wwwad /etc/wwwad/allowed.txt
   sudo chmod 640 /etc/wwwad/allowed.txt
   ```

4. **The service.**

   ```
   sudo cp /opt/courtyard/deploy/courtyard.service /etc/systemd/system/
   sudo systemctl daemon-reload
   sudo systemctl enable --now courtyard
   sudo journalctl -u courtyard -n 20
   ```

   The log should say `listening on http://127.0.0.1:8780/` and should
   not carry a warning that no sign-in is set up.

5. **nginx, and a certificate.** The site's file, then `https` from
   Let's Encrypt with certbot, which edits that file to add the
   certificate and to send `http` to `https`:

   ```
   sudo cp /opt/courtyard/deploy/nginx.conf /etc/nginx/wwwad/courtyard.conf
   sudo nginx -t && sudo systemctl reload nginx
   sudo apt install -y certbot python3-certbot-nginx
   sudo certbot --nginx -d courtyard.example.org
   ```

   (On Arch: `sudo pacman -S --needed certbot certbot-nginx`.)

## Checking it

From anywhere:

```
curl -s -o /dev/null -D - https://courtyard.example.org/ | head -5
curl -s -o /dev/null -D - https://courtyard.example.org/auth/google/login | grep -i '^location'
```

The first should answer `200` with `text/html`. The second should name
`accounts.google.com`, with your site's address in `redirect_uri`.

Then in a browser:

1. The page loads and you are walking in the courtyard.
2. "Sign in with Google", then "Join in": choose a name and a colour.
3. Open the site in a second browser, or on a phone, and see yourself;
   say something.
4. Walk into the portal, and press Back to return.
5. On a phone: walk, look, and open the chat.

If signing in fails, `docs/SIGN-IN-SETUP.md` has a section on what goes
wrong. The server's own account of it is in:

```
sudo journalctl -u courtyard -n 50
```

## Updating

```
sudo -u wwwad -H bash -c "cd /opt/courtyard && git pull && npm ci --omit=dev && npm run build && uv sync --project node_modules/wwwad-core/server --no-dev"
sudo systemctl restart courtyard
```

`npm ci` empties `node_modules`, which takes the server's Python
environment with it; that is why `uv sync` runs every time, and why the
service is restarted. A restart drops everyone for a few seconds; pages
reconnect by themselves.

When only the page has changed (`package.json` and `place.json`
untouched), this is enough, with no restart:

```
sudo -u wwwad -H bash -c "cd /opt/courtyard && git pull && npm run build"
```

## Bots

A bot is a separate program that joins in as a visitor: a character
that stands or walks somewhere and answers when spoken to
(wwwad-core's `docs/BOTS.md`). Nothing about a bot is kept in this
repository. Your part, as the site's owner, is a list of the bots you
let in, one `Name: key` line each, and a setting that names it:

```
sudo touch /etc/wwwad/courtyard-bots.txt
sudo chown root:wwwad /etc/wwwad/courtyard-bots.txt
sudo chmod 640 /etc/wwwad/courtyard-bots.txt
echo "WWWAD_ALLOWED_BOTS=/etc/wwwad/courtyard-bots.txt" | sudo tee -a /etc/wwwad/courtyard.env > /dev/null
sudo systemctl restart courtyard
```

A bot's own instructions say how to add its line.

## Taking it down

```
sudo systemctl disable --now courtyard
sudo rm /etc/systemd/system/courtyard.service /etc/nginx/wwwad/courtyard.conf
sudo systemctl daemon-reload
sudo nginx -t && sudo systemctl reload nginx
```

The folder `/opt/courtyard` and the settings in `/etc/wwwad/` are left
for you to remove.
