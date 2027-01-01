# Pictures and portal music

Each linking site supplies its own picture of the destination. Our
view of the Interstice is `static/pictures/interstice.webp`. See
[camera settings](DESIGN.md#portals-and-arrivals). Keep the door usable with
no picture. Only the screenshot tools wait for `__dbg.loaded()`.

Everything in a folder listed under `static` in `place.json` is public.
Use `wwwadStatic` to get file addresses. Keep `deploy/nginx.conf` in
sync with those folders and test the preview with the [static file check](../README.md#portals).
Keep `assets/` and `audition/` out of the list. The optional portal music
in `assets/` is CC0 and separate from the music performed in the square.
Keep the score and renderer in `assets/a-penny-short.cjs` with the MP3.
See [the rendering instructions](../assets/README.md).

The [portal](../src/60-portal.js) shows a gold armillary on a violet
arch until the engraving loads. Check both versions after a rebuild.

```bash
npm run check
npm run test:pictures
```

For a new public folder, read `node_modules/wwwad-core/docs/STATIC.md`
and follow [the nginx procedure](DEPLOY.md#static-folders).
