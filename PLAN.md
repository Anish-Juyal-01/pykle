# Pastel: version 1

*Status, 23 December 2026: built and working on this computer. Left to do: three friends try it, then put it online.*

Open `index.html` with a double-click. Everything runs in the browser.

## In one sentence

**Choose every color, effect and animation on your own page, then download the finished website as files you keep.**

Called Greenroom until 25 December 2026, then Pickle and Pickly for a few hours (Design Pickle already sells web design). The room, mirror and curtain on the front page come from that name. It was Pykle until 26 December 2026.

## Who it is for

People who want a striking site for a portfolio, app, product, shop or event, cannot write the animations themselves, and do not want to pay a builder every month.

## What already exists (checked 23 December 2026)

| Tool | What it does well | Where it stops |
|---|---|---|
| [Drome](https://drome.site) | The closest to this idea. Ready sections, palettes, scroll and pointer effects, page transitions | Going live costs [$16 a month per site](https://drome.site/pricing) for the first 100 sites, $23 after that. When the plan ends, [the site goes offline](https://drome.site/help/how-drome-works). Its download is [account data](https://drome.site/help/export-or-delete-account), not a website |
| [Framer](https://www.framer.com) | Polished editor | [No HTML export](https://www.framer.com/help/articles/can-i-export-my-website-to-html-and-self-host-it/) |
| [ScrollCraft](https://scrollcraft.space) | Free, no account, real HTML download | One idea: a background that moves as you scroll. 151 GitHub stars |
| [React Bits](https://github.com/DavidHDev/react-bits) | 220+ free effects, 54,897 stars | Loose parts for React developers. You build the page yourself |
| [GetLayers](https://www.getlayers.ai) | Beautiful templates, sections and scenes | Made for people working with a coding AI |

What this says:

- **People want effects.** 54,897 stars for a box of parts is strong proof.
- **"Pick effects, get a site" is not new.** Drome does it, and does it well.
- **Our gap:** the files are yours, it is free, and it has taste. It tells you when your choices start to fight each other. I found no tool that does all three.
- **The gap is narrow.** If Drome adds a real download, we are left with "free" and "has taste".

## How it works

The page is the tool. Your real website sits on the right, one plain list on the left. Click a part of the site, or its name in the list, and it changes in front of you.

1. **The front page is already changeable.** A real site sits under the headline, and a pointer shows how choosing works until you take over.
2. **Start from one of 6 finished designs:** a product, an app, a portfolio, a shop, an event or a studio.
3. **Choose.** Every choice plays right away on your own page. Undo goes back 100 steps. "Surprise me" makes a random mix that still works together.
4. **Make it yours.** Type straight onto the page, swap any picture, use your own photos, add, move and remove sections.
5. **Listen to the guide, or don't.** It speaks up when something will not work and offers a one-click fix.
6. **Download.** A folder with `index.html`, `style.css`, `script.js`, the fonts, your pictures and short steps for putting it online for free. Only the effects you chose are inside. `pastel.json` lets you open the site again later.

Pastel's own room takes on the colors of the site you are making.

## What you can choose

60 color sets in five kinds (Bright, Soft, Dark, Earthy, Clean), or your own mix. "All 60 colors" and "Choose with the whole screen" open the color wall (`app/wall.js`): every set is a strip that opens on a small page, a press floods the screen with it, and "Mix my own" is one big field of color with a light, colorful or dark page. 11 type pairings, 4 corner styles, and 1001 effects. Each part opens on its Originals (the 101 hand-made ones) and has families and a search box:

| Part | Families |
|---|---|
| Background (237) | Originals 15, Color fields 24, Lines 26, Cells 20, Patterns 40, Rays and rings 26, Glow 20, Places 14, Falling things 22, Solid shapes 10, Materials 20 |
| Headlines (174) | Originals 16, Slide in 16, Bounce in 14, Turn in 14, Grow in 11, Soft focus 11, Scatter in 8, Cut and reveal 7, Always moving 24, Near the pointer 20, Color and ink 33 |
| Pictures (146) | Originals 13, Reveals 30, Arrivals 14, Shapes 24, Frames 16, Darkroom 15, When you point 18, Never still 16 |
| Buttons (109) | Originals 11, Fill up 25, Edges 17, Depth 15, On the move 19, With a sign 12, Letter play 10 |
| Scrolling (57) | Originals 11, Sections arrive 18, Cards arrive 16, With your scroll 12 |
| Section edges (20) | Smooth and sharp, Drawn shapes. One for the whole page, or a different one for each section |
| Progress line (9) | Lines, All around |
| Counter (9) | Words and numbers, Marks |
| Pointer (86) | Originals 9, Tails 18, Sprinkles 29, Clicks 14, Companions 16 |
| Entrance (70) | Originals 9, Pieces 26, Sheets 23, The whole page 12 |
| Gallery (43) | Originals 10, Grids 15, Shapes and scatter 10, Strips and focus 8 |
| Menu (41) | Originals 7, Floating 16, Full screen 18 |

Sections, with the number of designs: opening (6), Moving words (2), What you offer (3), Gallery (2), Your story (2), How it works (2), What people say (2), Prices (2), Questions (2), Contact (2), Last line (2).

40 3D pictures come with it. Each was modeled and rendered for Pastel, and takes on any color set.

### Every effect passes the same check

- Works with any words, colors and pictures, not only the demo.
- Has a phone version, because phones have no cursor.
- Has a calm version for people who turn animation off.
- Text stays real text that search engines and screen readers can read.
- Never takes over scrolling.

### What the guide watches for

- More than three big effects at once.
- Ink covering a headline that reacts to the pointer.
- A poster opening with too many words.
- A gallery effect on a page with no gallery.
- A button that leads nowhere.

Before you share a download, it also lists made-up details that are still in it, such as `you@example.com`. Words stay readable without a warning, because every color set is checked for contrast.

## Why plain files

1. **Plain files, all in the browser (what we built).** Every effect is a small piece of plain HTML, CSS and JavaScript that we write. The preview and the download come from the same code, so they cannot differ. Costs almost nothing to run. *Trade-off:* each effect is written by hand.
2. **React with ready-made effect libraries.** Faster to fill the shelves. But React Bits [does not allow](https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md) passing its effects on in a bundle, GSAP [does not allow](https://gsap.com/community/standard-license/) no-code animation tools that compete with its owner Webflow, and people would need developer tools to open their own download.
3. **Extend an open-source page builder** such as GrapesJS. Dragging and editing come free, but we inherit a complicated editor made for layout, when the point here is choosing.

Scroll effects no longer need a library: every major browser has [supported them in plain CSS](https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline) since October 2026. Older browsers show the finished page without the scroll motion.

## Not in version 1

Accounts, hosting, custom domains, more than one page per site, shops and payments, blogs, AI writing, team editing, 3D worlds.

Contact buttons open email, WhatsApp or a link. A form that stores messages needs a server, so it waits.

## What is left

1. **Three friends** each make and publish a site without help from you.
2. **Launch:** GitHub, free hosting, one short reel.

## For whoever works on it

- `engine/` makes the site: colors, pictures, sections, effects, the page itself, the guide and the zip. The preview and the download use the same code.
- `app/` is Pastel itself: the live page, the list and the front page.
- `engine/own.js`: one thing by itself. "Color and animation" under anything selected gives that picture, those words, that button or that shape its own color (pictures: any of the 60 sets) and one of 18 animations. Kept as `color` and `move` next to its place, for pictures as `flower/turn/set`. The menu, the gallery and moving words follow the whole site.
- `engine/film.js` and `app/film.js`: videos. An uploaded mp4, webm or GIF (30 MB at most) is `clip:<id>.<kind>` anywhere a picture can be, or `film` on a section for a moving background; ids start with s (has sound) or m (silent). The files live in the browser's database (IndexedDB `pastel`), never in the saved site, and unused ones are cleared when the page opens. A YouTube or Vimeo link is an added thing of kind `video`; nothing but its still picture loads until somebody presses play. From a folder YouTube refuses to play inside a page, so there it opens by itself. The download has the files in `videos/`, and Pastel opens that whole zip again. Ripple, Pixels, Dissolve and X-ray leave videos alone. `node tests/browser.mjs film` checks it all.
- `pics/` holds the pictures. `node tools/render.mjs` makes them again from `tools/objects.js`.
- `node tools/serve.mjs 5200` runs a small local server for the tests.
- `node tests/check.mjs` takes a few seconds. `node tests/browser.mjs effects` (or `phone`, `calm`, `flow`, `files`) uses real Chrome. All 1001 take long in one go: run parts at the same time, `effects 5200 1/24` to `24/24`, about six at once.
- After changing a starting design, run `node tools/posters.mjs` to photograph it again.

## Risks

- **Too many effects make ugly sites.** That is the guide's whole job, and why few options show at a time.
- **Borrowed code.** We take ideas, never code, from libraries that forbid it.
- **Lost work.** Drafts live in the browser, which people clear. The download can always be opened again.
- **The name.** Pastel (usepastel.com) is a feedback tool for web designers, close to this field. Sort that out before launching under the name.

## When to stop

If two of the three friends do not finish a site they are happy to share, we fix that before any launch.

## Since version 1 (24 December 2026)

- Front page: a lit backstage room with the live site in its mirror (`app/room.js`, picture made by `tools/room.html`). One screen: a pointer keeps choosing colors, fonts, backgrounds and headlines until the visitor takes over. It rests in lychee, and leaving the editor brings lychee back. The room scrolls away with the page; do not pin it behind, Brave then lets it show through.
- Living things (`app/life.js`): butterflies, a ball to throw, steam. Swaying plants and rippling bulbs are in the room's shader. None of it runs for people who turn motion off.
- Moving (`app/move.js`): anything on the page can be dragged and resized. Phones keep their own places. Gallery pictures, the menu and moving words can't be moved by hand, because their effects place them.
- Adding: buttons, big and small words, objects, photos and shapes; these can also be turned, copied and brought to front.
- The rest of the front page (`app/lower.js`): one live page that plays any of the 1001 effects, then designs in lit frames on rendered shelves, a box that all the files fly into at once and that opens again when pressed, and questions with a ring of objects (both in `app/box.js`; box pictures are `pack0` to `pack9` in `tools/objects.js`). The shelves are scenes in `tools/room.html`.
- Eighteen starting designs on three shelves (sell something, show your work, bring people in). Their layouts were drawn after studying about twenty strong sites, such as award winners, small food brands, museums and magazines. Ideas only: no text, code or pictures were taken. `node tools/posters.mjs 5200 drink,radio` photographs only some of them.
- Ten more objects, six more color sets, six more openings, big numbers, color columns, a magazine page and shop cards.
- 28 more effects in `engine/fx-more.js`.
- New colors open in a circle from the middle of the mirror and roll through the room (`recolor` in `app/stage.js`, `wave` in `app/room.js`).
- Changing the category on the shelves turns every picture over in its frame, in a wave that runs the way you went.
- `node tests/browser.mjs together 5200 1/3` (then 2/3, 3/3) runs every scrolling effect with an edge, a line and a counter at once.
- `node tests/browser.mjs words 5200 menus|menus-phone|effects|designs [1/3]` measures that words can be seen: it photographs pages with and without their words in the first 18 color sets and every third newer one. For `effects` use parts of 24 (1/24 and so on, under 3 minutes each). Run it after adding a menu, a background or a design.
- The menu wears the colors of the first section, because it lies on it (`navHTML`).
- While somebody only watches the mirror, nothing below it is repainted (`owed` in `app/lower.js`). Never read `scrollY` or measure elements on every frame.
- Christmas: from 1 December to 2 January the front page has fairy lights, snow, a decorated room (`pics/xmas-wide.js`, `pics/xmas-tall.js`) and a bow on the box. `XMAS` in `app/room.js` decides, `app/xmas.js` does the rest; `?xmas=0` and `?xmas=1` show either one any day. The tree, present, hat and snowman stay as pictures people can use all year.
- Online: upload `index.html`, `app`, `engine` and `pics`. `.vercelignore` leaves the rest out.
- Entrance (`app/arrive.js`): a curtain opens when the room is painted, headings and rows rise once when reached, sections end in scallops, an awning, a wave and grass. Without a graphics chip (`.light`) the screen no longer tilts with the scroll, that alone cost 16 frames a second instead of 140.
- "Design my own" opens one choice: a finished design, a blank page, an outline, or a saved site. "Keep going with ..." sits at the bottom right, on phones at the top.
- What keeps the front page light: the room is drawn once and again only while colors change. Butterflies get a whole flight at once and the browser plays it; moving anything from script on every frame makes the browser rebuild the page. Snow, lights and steam move in small steps. `warmChip` in `app/lower.js` draws each effect preview once in the first second, so the first scroll does not stop for it. Effects in the mirror skip every other frame on fast screens; finished sites run at full speed.
- Speed is measured in Brave on the Intel graphics chip, because that is where people without a gaming laptop are. Nothing below the mirror works while the page is moving.
- 1001 effects (25 December): 900 new ones in `engine/many.js` (backgrounds), `many-words.js` (headlines), `many-parts.js` (pictures, buttons) and `many-page.js` (the rest). A few hand-made engines each do one kind of thing, and `recipes()` lists the looks made with them. An engine must stand on its own, because a download holds only the engine it uses, and it must undo everything it did.
- Every recipe brings its own small preview: `gy` for most, a real still of the background from `paintSkies` in `app/pick.js`. A resting preview must already show the effect, so give it a negative delay.
- Hearts: every effect can be kept in My favorites (`hearts` in `app/pick.js`, saved in the browser). All shows some of every family.
- One effect to take away: `engine/single.js` packs a script, an example page and a short help text for somebody else's website. Its colors are prefixed `--gr-`. `node tests/browser.mjs single 5200 1/18` to `18/18` opens every example page.
- Only looking: `#all-effects` shows every effect without the website making (`setOnly` in `app/lower.js`).
- From scratch: `scratchSite` in `engine/starts.js` makes a blank page or an outline of five sections. "Blank page" is also a section anybody can add. Sections can be named in the menu.
- Lag: a browser with graphics acceleration switched off draws everything with the processor. `slowNow` in `app/stage.js` is 2 then, 1 when frames keep coming late, and `goLight` drops decoration. Without this, moving the pointer over the hero lost about 14 seconds to freezes; with it, 0.1 to 0.8 in three runs. Loading still freezes 2 to 5 seconds.
- Next: three friends make a site each, then launch.
