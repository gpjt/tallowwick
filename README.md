# A World-wide WAD site to start from

[World-wide WAD](https://github.com/gpjt/world-wide-wad) is a
cheap-and-cheerful metaverse: you do not need to be a big company to
build a world of your own. Each world is an ordinary web page that draws its
own 3D place. A shared protocol lets visitors see each other and chat,
and a portal from one world to another is a plain link.

This repository is a working site to make your own from: a courtyard in
flat colours with steps, a terrace, a wall and a pillar to walk round,
and one portal, to [Amagasa Street](https://amagasa.gpjt.dev/). It is
deliberately plain, so that there is nothing to tear out.

You will almost certainly build with a coding agent. `AGENTS.md` is
written for it, whichever one you use: the rules of the project, the
commands, and where things are.

## Starting

On GitHub, press "Use this template" to make a repository of your own,
and clone it. You need Node 22 or later, and
[`uv`](https://docs.astral.sh/uv/) to run the server (it fetches Python
by itself).

```
npm install
npx playwright install chromium
npm run serve
```

Then open `http://localhost:8780/`. You are standing in the courtyard:
W A S D or the arrow keys walk, dragging looks around. On a phone, the
left thumb walks and the right looks.

Without sign-in set up you are a watcher: you can walk, but nobody sees
you and there is no chat. That is enough to build the place. To see
yourself from a second browser and talk, set up sign-in for
development: `node_modules/wwwad-core/docs/SIGN-IN-SETUP.md`, Part 1.

Check that all is well before you change anything:

```
npm test
```

It takes several minutes: it opens the page in a headless browser as a
desktop and as a phone, walks the routes in `test/walk.json`, and runs
two browsers against the real server.

## Making it yours

1. **Change the place.** `src/40-scene.js` is the courtyard. Move a
   wall, change a colour, run `npm run serve` again and look.
2. **Name it.** The template calls itself "The Courtyard" and
   `courtyard`. The names are in:
   - `src/page.html`: the title, the mark in the corner, the first
     line of the log
   - `place.json`: `name`
   - `package.json`: `name`, `description`, and the port in `serve`
   - `test/site.cjs`: `name` and `called`
   - `deploy/courtyard.service` (and its file name) and
     `deploy/nginx.conf`
   - `docs/DEPLOY.md` and `docs/DESIGN.md`
3. **Keep the three lists of places in step**: `PLACES` in
   `src/90-walk.js`, `arrivals` in `place.json`, and the spots in
   `test/site.cjs`.
4. **Write down what the place is** in `docs/DESIGN.md`, and keep
   `AGENTS.md` true as the project grows.

To find the coordinates of a spot, stand on it with `#position=on`
after the address: `http://localhost:8780/#position=on`.

## Portals

The portal here leads to Amagasa Street. A portal is only a link, so
you can point it, or more of them, at any World-wide WAD site
(`src/60-portal.js`).

A portal back to your site has to be added to the other site by its
owner. For Amagasa Street, open an issue on
[gpjt/amagasa](https://github.com/gpjt/amagasa) giving the address of
your site and the name of the place people should arrive at (here,
"Amagasa door").

## Putting it on the internet

Two ways, both with Google sign-in so that you choose who may join in:

- `docs/PYTHONANYWHERE.md`: an account on PythonAnywhere, at
  `https://<your username>.pythonanywhere.com`. No machine, DNS or
  certificate to arrange. Start here.
- `docs/DEPLOY.md`: a machine of your own, at a name of your own.

## What is here

- `src/` the site: `page.html` and the script, in parts that
  `build.mjs` joins into one page, `dist/index.html`.
- `place.json` what the server is told about the place.
- `test/` what the shared tests need to know about this site, and its
  walking routes.
- `deploy/`, `docs/DEPLOY.md`, `docs/PYTHONANYWHERE.md` running it for
  real.
- `docs/DESIGN.md` what the place is.
- `AGENTS.md` instructions for a coding agent; `CLAUDE.md` only points
  to it.

The code for presence, chat, sign-in and the server is
[wwwad-core](https://github.com/gpjt/wwwad-core), and for walking
[wwwad-walk](https://github.com/gpjt/wwwad-walk). Both are fetched by
`npm install`, pinned to a commit in `package.json`. To take a newer
version of either, install it again at the newer commit and run the
tests:

```
npm install "git+https://github.com/gpjt/wwwad-core.git#<commit>"
```

## Licence

Apache 2.0; see `LICENSE`. Your site is yours: change the licence of
what you add if you wish.
