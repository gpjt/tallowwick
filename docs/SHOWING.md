# Showing the owner

When Giles asks to try an idea, build the smallest finished example
that answers the question. Decide where to stand as you design it.
For example, to judge a change to the clock procession, show the
mechanism from the gallery and the sightline up Market Lane. For a
change seen on turning a corner, start just before it and say which
way to walk. Keep the approved parts of the scene and reuse the same
links and moments as the trial evolves.

1. **Serve the working copy.** Giles chose the VM's Tailscale address
   on port 8780 so a phone or workstation on the tailnet can reach it.
   Bind only to that interface. Keep the address and host name out of
   the repo. See [preview setup](../README.md#looking-at-work-as-it-is-made).
   Check the link serves the latest build before sending it. If Giles cannot
   reach it, send the pictures and explain why.
2. **Choose the stops.** Reuse an existing stop when it shows the
   change. Otherwise add just the views needed to a list in
   `src/70-tour.js`. These links are public on a deployed build.
   They open alone, with no voice, chat or sign-in. Keep them out of
   Places and `place.json`. Use `#position=on` to reproduce a reported
   viewpoint. Check `under` wherever floors overlap and use `tall` for
   a different upright framing. A zoom can show an unreachable detail.
3. **Make a moment repeatable.** Give each replayable stop an explicit
   `t` (even `t: 0`) to set both the animation clock and town time.
   Start just before the event. Pressing the name must bring back
   the same view, moving parts and sounds. Use
   `seekTown` to reset the scheduled bells and lutes together. Test
   `after` for later frames. Keep the older timed links working.
4. **Look first.** Rebuild before taking shots. Inspect every stop
   with its bar visible on desktop and phone. Try replay with sound on.
   Check the bar fits, the subject is clear and reload works. Run
   the tests for the change. For the two example stops use

   ```
   npm run test:tour
   ```

   For an individual phone shot use

   ```
   npm run check
   npm run shot -- '{"w":390,"h":780,"touch":true,"mobile":true,"address":"?tour=clock.gallery","shots":[{"tour":"clock.gallery","ui":1,"out":"shots/try.jpg"}]}'
   ```

5. **Send full links with your judgement.** Say what changed, where
   to look and what you think works. Ask one question at a time. For
   instance, using an example address only,

   > [Market Lane](http://192.0.2.10:8780/?tour=clock.arrival) shows
   > how the tower sits between the gables.
   >
   > [The procession](http://192.0.2.10:8780/?tour=clock.gallery)
   > starts just before the last big strike. Tap the title to replay.
   > I like seeing the whole line of figures. Can you still make out
   > the king's expression on your phone?

   For a comparison, offer a temporary switch, a slider with its
   numeric value visible or two links with different query settings.
   The tour preserves other settings in the address. For sound use
   the [mix workflow](../README.md#tuning-the-sites-mix). For multiplayer
   changes give a short two-device script on ordinary pages. For a deployment or test
   fix, report what you verified.
6. **Iterate.** Follow the owner's feedback, including new ideas.
   When they accept a change, finish the tests, remove temporary
   controls, and record useful links beside the feature in
   `docs/DESIGN.md`. Remove abandoned trials and their stops.
   Acceptance and permission to commit are separate.
