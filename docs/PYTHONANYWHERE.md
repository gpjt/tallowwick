# Archived PythonAnywhere proof of concept

The trial is complete. We no longer track, update or monitor this
instance. The notes below record the procedure we tried in December
2026. For the maintained site, use [the deployment guide](DEPLOY.md).

[PythonAnywhere](https://www.pythonanywhere.com/) can run this site from
an account there, at `https://<your username>.pythonanywhere.com`, with
no machine of your own, no DNS and no certificate to arrange.

It uses PythonAnywhere's support for sites that listen on a socket,
which is described in their help pages as being for "ASGI" sites and is
still experimental: they say its commands may change. Those pages are
the authority if something here no longer matches:
[the command line](https://help.pythonanywhere.com/pages/ASGICommandLine/)
and [Node](https://help.pythonanywhere.com/pages/Node/).

**Initial deployment complete.** On 17 December 2026 the owner followed
steps 1–8 on a new US account to deploy
[Tallowwick](https://tallowwick.pythonanywhere.com/). Both the username
and the site name were `tallowwick`. The owner confirmed that the town
loaded in watcher mode and that Google sign-in worked on a PC and a
Galaxy Z Fold6.

The template's authors also tested steps 1–8 with `courtyard` on a free
account on 15 December 2026. The owner later confirmed a page update
on Tallowwick. Updating the server dependency, running bots here and
the longer-term limits of a free account remain untested.

Everything below is typed into a **Bash console** on PythonAnywhere
("Consoles", then "Bash"), except where it says otherwise. `$USER` in a
command is your username there; the console fills it in. On the EU
site, write `$USER.eu.pythonanywhere.com` wherever this says
`$USER.pythonanywhere.com`.

## 1. Make an API token, then open a new console

**Do this first. Without it, step 6 fails.**

1. On PythonAnywhere, open the "Account" page.
2. Open its "API token" tab.
3. Press the button that creates a token.
4. **Start a new Bash console.** The token is given to consoles opened
   after it was made, and not to one that was already open.

In the new console, check that it is there. This does not show it:

```
test -n "$API_TOKEN" && echo "token is set" || echo "no token in this console"
```

If it says there is no token, the console is an old one: close it and
open another.

Then give the site a short name of your own, in place of `courtyard`
below: letters, digits and hyphens only. It names a folder and three
files in your account and nothing else; visitors never see it. Every
command in this guide uses it as `$WWWAD_SITE`.

```
echo 'export WWWAD_SITE=courtyard' >> ~/.bashrc
source ~/.bashrc
echo "the site is $WWWAD_SITE"
```

Consoles opened later have it already. Most steps below begin by going
to the site's folder, so that you can stop after any step and carry on
in a new console.

## 2. Node, to build the page

PythonAnywhere has no Node until you install it, with `nvm`:

```
git clone --depth 1 https://github.com/creationix/nvm.git ~/nvm
source ~/nvm/nvm.sh
echo 'source ~/nvm/nvm.sh' >> ~/.bashrc
nvm install 22
nvm alias default 22
node --version
```

The last line should print a version beginning `v22`. If `nvm install
22` fails, try `nvm install 20`: the build needs nothing newer.

## 3. Your site's code, and its page

Use your own repository's address:

```
git clone https://github.com/<you>/<your-site>.git ~/$WWWAD_SITE
cd ~/$WWWAD_SITE
npm ci --omit=dev
npm run build
ls -l dist/index.html
```

The last line should show the page, a file of some hundreds of
kilobytes.

If your repository is private, `git clone` asks for a user name and a
password. GitHub takes no account password there: the simplest way
round is to make the repository public, which is safe as long as no
secret was ever put in it, and none should have been. Otherwise see
GitHub's help on personal access tokens or deploy keys. That path has
not been tried here.

## 4. The server

It is wwwad-core's, written in Python, and is installed into a
virtualenv of its own at the same commit your `package.json` pins:

```
cd ~/$WWWAD_SITE
CORE=$(grep -o 'wwwad-core#[0-9a-f]*' package.json | cut -d# -f2)
echo "wwwad-core at $CORE"
mkvirtualenv wwwad --python=python3.13
pip install "https://github.com/gpjt/wwwad-core/archive/$CORE.tar.gz#subdirectory=server"
pip install --upgrade pythonanywhere
wwwad-server --help | head -3
```

The `echo` should print a long commit, and the last line the start of
the server's help. `mkvirtualenv` leaves you inside the virtualenv
(the prompt begins `(wwwad)`); in a later console, `workon wwwad` goes
back into it. `pip install --upgrade pythonanywhere` gives you the `pa`
command used below.

## 5. A file for the site's settings

The server reads its settings from this file. Start with it holding
only the site's address; sign-in is added in step 8. Until then
everyone who visits is a watcher: they can walk about, and nobody sees
them.

```
echo "WWWAD_PUBLIC_URL=https://$USER.pythonanywhere.com" > ~/$WWWAD_SITE.env
chmod 600 ~/$WWWAD_SITE.env
```

## 6. Create the site

In a console where `workon wwwad` has been run (or still in the one
from step 4):

```
pa website create --domain $USER.pythonanywhere.com --command "/home/$USER/.virtualenvs/wwwad/bin/wwwad-server --place /home/$USER/$WWWAD_SITE/place.json --page /home/$USER/$WWWAD_SITE/dist/index.html --env-file /home/$USER/$WWWAD_SITE.env --socket \${DOMAIN_SOCKET}"
```

Type it exactly, backslash included: `${DOMAIN_SOCKET}` must reach
PythonAnywhere as it is written, and they fill it in.

When it works it says that the site is live, and gives its address.

If it says you have no API token, go back to step 1: you are in a
console that was opened before the token was made.

## 7. Look at it

The site does not start until someone asks for it, and the first
answer can take a while.

```
curl -s -o /dev/null -w "%{http_code}\n" https://$USER.pythonanywhere.com/
```

`200` means the page is being served. A `404` in the first few seconds
is PythonAnywhere's own, while the site comes up: wait and try again.
Then open `https://<your username>.pythonanywhere.com/` in a browser:
you should be standing in your site.

The server's own account of itself is in two logs. Its first line can
take a minute to appear after the site has started:

```
tail -5 /var/log/$USER.pythonanywhere.com.server.log
tail -20 /var/log/$USER.pythonanywhere.com.error.log
```

The first should say `listening on the socket`. If the site does not
come up, the second says why: most often a path in the command that
does not exist.

## 8. Sign-in, so that people can join in

1. **Make a Google sign-in client**, following wwwad-core's guide,
   Part 2:
   [docs/SIGN-IN-SETUP.md](https://github.com/gpjt/wwwad-core/blob/main/docs/SIGN-IN-SETUP.md).
   The redirect address to give Google is:

   ```
   https://<your username>.pythonanywhere.com/auth/google/callback
   ```

2. **Add the keys to the settings file.** They are typed or pasted at
   prompts that do not show the secret, straight into the file. Never
   put them in the repository, and never give them to a coding agent.

   ```
   read -r -p "Google client ID: " CID
   read -rs -p "Google client secret: " CSECRET && echo
   echo "WWWAD_GOOGLE_CLIENT_ID=$CID" >> ~/$WWWAD_SITE.env
   echo "WWWAD_GOOGLE_CLIENT_SECRET=$CSECRET" >> ~/$WWWAD_SITE.env
   echo "WWWAD_SESSION_SECRET=$(python3 -c 'import secrets; print(secrets.token_urlsafe(32))')" >> ~/$WWWAD_SITE.env
   echo "WWWAD_ALLOWED_EMAILS=/home/$USER/$WWWAD_SITE-allowed.txt" >> ~/$WWWAD_SITE.env
   unset CID CSECRET
   ```

3. **Say who may join in**: one Google account's address to a line,
   starting with your own.

   ```
   nano ~/$WWWAD_SITE-allowed.txt
   chmod 600 ~/$WWWAD_SITE-allowed.txt
   ```

4. **Restart the site** so that it reads the new settings:

   ```
   workon wwwad
   pa website reload --domain $USER.pythonanywhere.com
   ```

**For a minute or two after any restart the site answers "502 Bad
Gateway".** That is normal here, and passes by itself: wait, and load
the page again.

**To let someone else in later**, add their address to the same file
and restart the site again, as in 4.

Then, in the browser: "Sign in with Google", "Join in", choose a name
and a colour. Open the site in a second browser, or on a phone, and
see yourself; say something.

If the site stops answering after this step, the error log from step 7
says which setting is missing or wrong.

## Updating

The owner used the page update below for the Amagasa portal change
(`0314d65`). The site returned temporary 502 errors after the reload,
then served the new page.

After any change, restart the site: a new page, a new `place.json`, or
a change to who may join in.

```
cd ~/$WWWAD_SITE && git pull && npm run build
workon wwwad
pa website reload --domain $USER.pythonanywhere.com
```

When the commit of `wwwad-core` in `package.json` has changed, install
the server again as well:

```
cd ~/$WWWAD_SITE && git pull && npm ci --omit=dev && npm run build
workon wwwad
CORE=$(grep -o 'wwwad-core#[0-9a-f]*' package.json | cut -d# -f2)
pip install --force-reinstall "https://github.com/gpjt/wwwad-core/archive/$CORE.tar.gz#subdirectory=server"
pa website reload --domain $USER.pythonanywhere.com
```

A restart takes the site away for a minute or two ("502 Bad Gateway");
visitors' pages reconnect by themselves when it is back.

## Changing the command, or taking the site down

The command a site runs cannot be edited. To change it, or to remove
the site:

```
workon wwwad
pa website delete --domain $USER.pythonanywhere.com
```

and, to change it, create it again as in step 6.

## Bots

As in `docs/DEPLOY.md`: a list of the bots you let in, one `Name: key`
line each, and a setting that names it.

```
touch ~/$WWWAD_SITE-bots.txt && chmod 600 ~/$WWWAD_SITE-bots.txt
echo "WWWAD_ALLOWED_BOTS=/home/$USER/$WWWAD_SITE-bots.txt" >> ~/$WWWAD_SITE.env
workon wwwad
pa website reload --domain $USER.pythonanywhere.com
```

After adding a bot to the list, restart the site again.

A bot is a program of its own and must run somewhere that can reach
the site; that need not be PythonAnywhere.

## Not known

- Whether a free account's site of this kind stops after a time unless
  renewed, as ordinary free sites there do.
- Whether a connection left open for hours is cut. The page reconnects
  by itself if it is.
- How much of a free account's disk Node and the site's dependencies
  take. They fitted on a new one.
- Why a changed list of people was not noticed without a restart when
  this was tried, which is why this guide restarts after every change.
- The site must run as one process, because who is present is kept in
  its memory. The command above starts one. Nothing here has checked
  what PythonAnywhere does when a site is busy.
