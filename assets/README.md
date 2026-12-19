# Music for portals to Tallowwick

[A Penny Short](a-penny-short.mp3) is an original dance for four synthesised
lutes. The mono MP3 loops every 15.36 seconds. Copy it to your site and
adjust the volume and stereo position as visitors approach the portal.

The composition and this recording are dedicated to the public domain
under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).
No credit or backlink is required.

The [marketplace performance of Fantasie VIII](../README.md#licence)
has separate licence terms.

## Rebuilding the loop

[The score and renderer](a-penny-short.cjs) contain the four parts,
timing, dynamics and reflections. They use the [lute synthesiser](../audition/instruments.js)
without loading the marketplace score. Each row of the score is one
bar of 6/8. The end of the last bar rings over the start of the first.

From the repository root, render the 491,520 mono samples with Node,
then encode them with FFmpeg. Both outputs go in `dist/`, leaving the
published MP3 untouched.

```bash
node assets/a-penny-short.cjs &&
ffmpeg -y -f f32le -ar 32000 -ac 1 -i dist/a-penny-short.f32 \
  -b:a 64k -codec:a libmp3lame dist/a-penny-short.mp3
```

We reproduced the MP3 using Node 25.6.0 and FFmpeg 9.0.2 from the Linux x86-64
build of `imageio-ffmpeg` 0.8.2. With those versions the following
check succeeds silently. Other encoders or versions may differ.

```bash
cmp dist/a-penny-short.mp3 assets/a-penny-short.mp3
```
