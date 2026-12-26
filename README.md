# THE GAME THAT HATES YOU · World Tour Edition

Developed by **Yogesh Koyal**.

Double-click `standalone.html` in Chrome or Edge. The game works offline. The editable version opens through `index.html` with the other project files alongside it.

## Play

Explore 16 scrolling districts, clear three locks in each, and finish the exit punchline. The campaign contains 64 challenges. A striped plate needs one second of standing. Other locks use clues, ordered actions, switches, symbol signals, or the wandering ticket.

- A / D or left / right arrows move.
- Space jumps. E interacts near a console or exit.
- H opens a progressive hint. Esc closes a dialog or pauses.
- Click buttons or use Tab and Enter. Touch controls appear on touch devices.
- Settings include volume, comic reactions, motion, contrast, cinema mode and fullscreen.

Each lock awards 100 points. Mistakes and hints are recorded separately. Progress, records and settings use local browser storage. Reset progress in Settings and confirm. The World Tour uses a separate save from the original edition.

## Hosts and references

The portraits are original cartoon interpretations of the requested host styles. Dialogue and punchline remixes are fictional. No creator participation or endorsement is implied. “Flet Gamers” is the supplied name and is treated as an original arcade host because its identity could not be verified.

Short title and channel references appear in the archive cards and some clues. Sources include [CarryMinati’s upload](https://www.youtube.com/watch?v=-aT6tp03RWs), [Techno Gamerz’s gameplay upload](https://www.youtube.com/watch?v=3uxDhtiXHMQ), and [Mythpat’s channel](https://www.youtube.com/channel/UCx6F-rETGiz7xf_vkMmX2yQ). Personal rumors were not used as facts.

## Sound credits

The game synthesizes its interface tones and original “faa” / “aaag” cartoon reactions locally. It also plays short, volume-limited excerpts from these non-musical CC0 recordings:

- [UncleSigmund — ahhh](https://commons.wikimedia.org/wiki/File:UncleSigmund_-_ahhh_%28cc0%29_%28freesound%29.mp3), CC0
- [Cartoon Laugh — JohnsonBrandEditing](https://commons.wikimedia.org/wiki/File:Cartoon_Laugh.ogg), CC0

These are reusable reaction effects. They are not recordings of the named gaming creators or verified versions of a particular viral meme. Turn off Comic reaction sounds in Settings to retain the normal interface tones alone.

## Edit and build

- `data.js` contains districts, puzzles, host dialogue and archive references.
- `art.js` draws the original Canvas scenes and characters.
- `game.js` handles movement, puzzles, saves, menus and settings.
- `reactions.js` handles original sound synthesis and CC0 excerpts.
- `assets/` contains the source recordings.
- `style.css` and `polish.css` contain the interface styles.

Run `node build.js` to regenerate `audio-assets.js` and the self-contained `standalone.html` after editing. Run `node build.js --test` to also generate the browser test page in the workspace’s `work/` folder. The test page exercises the state machine through real DOM buttons and keyboard events.
