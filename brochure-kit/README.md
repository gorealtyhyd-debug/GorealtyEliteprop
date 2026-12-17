# Brochure kit: a project page from a brochure folder (free, no AI)

Three steps: **import** the folder, **review** what was found, **build** the page.

## What you need

Python with PyMuPDF and Pillow, plus Node.js. All three are already installed on this computer.
On another computer, install the Python parts with:

```powershell
pip install pymupdf pillow
```

## 1. Start the site

In VS Code's terminal, in the website folder `gorealty-next` (or use the "gorealty-next" preview in Claude):

```powershell
npm run dev
```

The site opens at http://localhost:3000.

Keep it running.

## 2. Import a brochure folder

In a **second** terminal, in the website folder, give the project folder (paste the path in quotes):

```powershell
python brochure-kit/import_brochure.py "C:\Users\admin\Desktop\Projects\PRESTIGE BEVERLY HILLS - P02400003715"
```

What it reads:

- **Every PDF** in the folder and its sub-folders. Pictures are saved with their original bytes, so they're as sharp as the brochure. Plan pages are also rendered as sharp lossless PNG (about 3600 px), because plans are usually drawn as lines rather than stored as photos.
- **Plan pictures** in the folder. Names like `Type-A-3BHK-1796sqft.jpg` become home types automatically, and `Master-Plan.jpg` becomes the master plan.
- **`details.json` from Atlas**, if present: builder, RERA, towers, total homes, completion date and rate.
- **Text in the PDFs:** RERA numbers, BHK, sizes in sft, acres, towers, floors, address and amenities. Each one keeps the page it was read from.

It takes about 1 to 3 minutes for an 80-page brochure. Everything goes to `brochures/<project-name>/`.

Options:

- `--slug fortune-one`: choose the page name. By default it comes from the project name.
- `--stock 6`: how many HD stock photos to add when the brochure has fewer than 4 project photos. Use `0` for none.

## 3. Review

Open http://localhost:3000/brochure-review.html (or the link the importer prints).

- **Facts:** correct anything wrong. The small grey buttons are other values found in the brochure, with their page number; click one to use it.
- **Homes and floor plans:** one row per home type, with name, BHK, size, facing and plan picture. Click a plan to see it large.
- **Pages and pictures:** set what each one is (Hero, Gallery, Floor plan, Master plan, Leave out). Use the filter buttons to see, for example, only the Gallery. Only one picture can be the Hero (the top of the page). The importer suggests the sharpest wide photo.

Then press **Save and build page**. The page opens in a new tab.

## 4. Build from the terminal (optional)

```powershell
node brochure-kit/build-brochure.js prestige-beverly-hills
```

It writes `prestige-beverly-hills.html` in the CINQ project-page design:

- hero
- overview with the facts and the brochure download
- floor plans for every home type, with an enlarge button
- price calculator
- gallery
- amenities
- master plan with zoom
- location map
- similar projects

Only the pictures you chose are copied, unchanged, to `public/assets/projects/<name>/`.

- **Brochure download:** a brochure up to 40 MB is put on the site. A larger one makes the button ask on WhatsApp instead.
- **Existing projects:** if the page name matches an existing project (for example `fortune-one`), it replaces the generated page, and `node build-all.js` leaves it alone from then on.
- **New projects:** a project that isn't in the listings yet gets its page, but no card on the Apartments page yet. That comes with the Atlas step.

## Stock photos when a brochure has few photos

- **With a free Pexels key:** HD photos are downloaded from Pexels (free licence). Get a key at https://www.pexels.com/api/, then put it in the file `brochure-kit/.pexels-key`. Keep the key private and don't share it.
- **Without a key:** the site's own Pexels photos are used.
- **Either way,** stock photos are labelled "Representative image" on the page.

## 5. Trace a floor plan for the 2D plan, 3D plan and walkthrough

Open the tracer at http://localhost:3000/plan-tracer.html, then pick the project and the home type.

**Rooms.** Choose **Room** and drag a box over each room.

- Draw on the inside of its walls, and leave the wall gap between rooms just as the plan shows. The gaps become the walls.
- Rooms drawn touching, with no gap, become one open space. Use this for the living area and dining, for example.
- In the box that opens, pick the room type and type the printed size, for example `11'0" x 11'6"`. The printed sizes set the scale, so type at least two. Brochure drawings are seldom exactly to scale, and the sizes correct for that.
- Draw passages and lobbies as rooms too (type **Passage**), so the walkthrough can move through them.

**Doors and windows.** Choose a tool and click on the wall:

- **Door:** a hinged door. It opens into the bedroom or bathroom side, against the nearer wall.
- **Sliding door:** a glass door to a balcony or deck.
- **Opening:** a doorway with no door.
- **Window:** on outer walls.
- **Main door:** once, on the outer wall.

Change a width in the list on the right if needed.

**Preview.** It updates as you draw: walls, doors, windows, balcony railings and furniture. Furniture is placed by rules for each room type:

- beds against a solid wall, with a wardrobe on another wall
- the sofa facing the TV
- the dining set with room to walk around it
- kitchen counters in an L
- in bathrooms, the WC, a basin and a shower

Check that it looks right. If something sits oddly, move a door or window, or redraw a room.

Then press **Save and make 3D**. It takes about 5 to 8 minutes, and the log below the button shows progress. It makes:

- `plan-<n>.js`: the plan model
- `plan-<n>-3d.webp`: the 3D plan picture
- `walk-<n>/`: the walkthrough lighting and its start picture

Close other heavy programs first, because the lighting needs graphics memory.

To do the same from the terminal:

```powershell
python brochure-kit/make_3d.py prestige-beverly-hills 0
```

Add `--no-walk` for the 3D picture only, about 1 minute.

Then build the page from the review screen.

- **Floor plans section:** every traced home type gets **3D plan / 2D plan / Brochure plan** tabs.
- **Walkthrough:** the first traced home type with lighting gets the walkthrough section. It works like CINQ's: it loads on click, has a guided tour, hold-to-walk and room buttons.

## Not in this version yet

- Tap points on the master plan, like CINQ's towers.
- Curved or angled walls. Trace them as the nearest boxes.

## Files

| File | What it is |
|---|---|
| `brochure-kit/import_brochure.py` | Reads the folder |
| `public/brochure-review.html` | The review screen |
| `app/api/brochures/…`, `app/brochures/…`, `app/kit/…` | The review screen's and tracer's actions (save, build, make 3D). They answer only on this computer while `npm run dev` runs, never on the published site |
| `brochure-kit/build-brochure.js` | Writes the page |
| `public/plan-tracer.html` | The tracer screen |
| `brochure-kit/trace-to-plan.js` | Turns a trace into a plan model: walls, doors, windows, furniture, walk stops |
| `brochure-kit/make_3d.py` | Makes the 3D plan picture and walkthrough lighting (uses `public/plan-3d.html` and `public/walk-bake-plan.html`) |
| `brochure-kit/make-home3d.js` | Rebuilds `public/assets/js/home3d.js`, the 3D home for any plan, from the CINQ interior |
| `brochures/` | Imported material: page pictures, extracted pictures, text and `project.json` |
| `public/assets/projects/<name>/` | The pictures a built page uses |
