# PythonAnywhere trial · archived

**Complete.** Giles used this instance to test the template's deployment
instructions in December 2026. Leave it out of updates, monitoring and
release checks. [Tallowwick on virtua](DEPLOY.md) is the maintained site.

## What worked

On 17 December Giles deployed to `tallowwick.pythonanywhere.com` on
a new US account. The username and site name could both be `tallowwick`.
He confirmed that the town loaded for watchers and that Google sign-in
worked on a PC and a Galaxy Z Fold6.

The trial built the page with Node 22 and ran core's Python server in
a separate virtual environment on the platform's domain socket. A new
Bash console was needed after creating the API token. Installing Node
with nvm took a few minutes.

Giles later pulled and rebuilt the page for the Amagasa portal change
(`0314d65`). The site returned temporary 502 errors after reload, then
served the updated page. The maintained town has since replaced that
portal with the Interstice.

## Scope of the trial

The trial did not cover upgrading the server dependency, running bots,
the later voice and static file setup, or the long-term limits of a
free account. It used the old email allowlist. Its restart procedure
and platform-specific commands describe that installation only.

The [original instructions and observations](https://github.com/gpjt/tallowwick/blob/f7ed57c/docs/PYTHONANYWHERE.md)
are preserved in Git. From a checkout with full history, read them with

```bash
git show f7ed57c:docs/PYTHONANYWHERE.md
```
