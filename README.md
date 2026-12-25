# Fakeserver 3.1

Changes how a server looks **on your own screen only**: name, description, icon, banner, numbers, boosts, perks, the server tag, your vanity link's invite card, and made-up members with profiles and badges. Nothing is sent to Discord or to other people.

## Install
Upload `index.js` and `manifest.json` in the same commit, add the plugin by its raw folder link, and if you had an older one, remove it first.

## Use
1. Open the server, then in the plugin's settings tap **Use the server I'm in**.
2. Fill in what you want. Changes apply after a moment.
3. For people, turn on member list, voice channel and/or profiles, then **Add a person** (or paste a list).

Settings from 2.6 carry over. Differences:
- There are no Discord Staff, Partner or Moderator badges and no Verified or Partnered server marks.
- People are always made up: an `id` in the list is ignored, so nothing is attached to a real account.
- Voice people sit in one channel (the chosen one, or the server's first).
- `boostMonths` is now a number of months. `nitroMonths` is new (`nitroLevel` still works).
- Perks are only added; real server features are never removed.

While Server Settings is open the real name, description, icon, banner and splash are used, so made-up ones aren't saved. Check them there before saving anyway.

## Boosts, perks and tag
- The Server Boosts screen: set **Boosts (total)** and **Boosts spent**; available is the difference.
- **Every boost perk** shows Level 3 and the visual perks as unlocked. Upload size, sound and stream quality are left alone.
- **Server tag** plus **Wear the tag** puts it next to your name, on your screen only.

If something doesn't show, tap **Copy report**: it lists which parts of Discord were found on your version.

## Build
`npm install`, then `npm run build`.
