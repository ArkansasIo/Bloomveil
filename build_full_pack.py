#!/usr/bin/env python3
"""Assemble a complete Bloomveil drop-in reskin pack mirroring Cinderveil's asset paths.
All source art is the newly generated Bloomveil sheets in assets-reskin/."""
from PIL import Image, ImageEnhance, ImageOps
import pathlib, shutil

SRC = pathlib.Path.home() / "workspace/cinderveil-clone/assets-reskin"
OUT = pathlib.Path.home() / "workspace/cinderveil-clone/bloomveil-dropin"
ART = OUT / "assets/art"
if OUT.exists():
    shutil.rmtree(OUT)
ART.mkdir(parents=True)

def load(name):
    return Image.open(SRC / name).convert("RGB")

def tiles(img, cols, rows):
    w, h = img.size
    return [img.crop((c*w//cols, r*h//rows, (c+1)*w//cols, (r+1)*h//rows))
            for r in range(rows) for c in range(cols)]

def sheet(tile_list, cols, tile=512):
    rows = (len(tile_list) + cols - 1) // cols
    out = Image.new("RGB", (cols*tile, rows*tile), (8, 24, 26))
    for i, t in enumerate(tile_list):
        t = ImageOps.fit(t, (tile, tile))
        out.paste(t, ((i % cols)*tile, (i//cols)*tile))
    return out

def save(img, path, q=88):
    path.parent.mkdir(parents=True, exist_ok=True)
    img.save(path, quality=q)
    print(path.relative_to(OUT), img.size)

cover = load("bloomveil-cover.jpg")
ground = load("bloomveil-ground-texture.jpg")
loc = tiles(load("bloomveil-locations.jpg"), 3, 3)          # core fen heights / city crown catacomb / cistern grotto gaol
ppl = tiles(load("bloomveil-people.jpg"), 3, 3)
named = tiles(load("bloomveil-named-characters.jpg"), 4, 4)
arm = tiles(load("bloomveil-armory.jpg"), 4, 4)
items = tiles(load("bloomveil-items-icons.jpg"), 4, 3)      # leafblade shield flask orb / helm bow cloak crystal / pouch shell ring key
beast = tiles(load("bloomveil-bestiary.jpg"), 3, 2)         # sentinel stag flytrap / cultist crab warden

# --- cover (same filename = drop-in) ---
save(ImageOps.fit(cover, (1254, 1254)), OUT / "assets/cinderveil-cover.jpg")

# --- square sheets matching the original grid layouts ---
save(sheet(loc, 3), ART / "locations.jpg")
save(sheet(ppl, 3), ART / "people.jpg")
save(sheet(named, 4), ART / "named-characters.jpg")
save(sheet(arm, 4), ART / "armory.jpg")
# bestiary 3x3: undead beast knight / sorcerer construct spirit / abomination dragon highborn
save(sheet([beast[3], beast[1], beast[0], named[3], beast[4], named[13], beast[2], ppl[5], beast[5]], 3), ART / "bestiary.jpg")
# relics 4x4: arms legs talisman flask / pot grease moss shard / jar vial stone seed / note frag ember lock
save(sheet([items[6], items[9], items[10], items[2], items[8], items[3], items[6], items[7],
            items[2], items[3], items[7], items[8], loc[3], items[7], items[3], items[11]], 4), ART / "relics.jpg")
# menu-icons 3x3: equip pouch status / map book skull / keys gear party
save(sheet([arm[1], items[8], items[10], loc[3], cover, beast[3], items[11], items[7], ppl[0]], 3), ART / "menu-icons.jpg")
# frontier-creatures 2x2 + northern-monsters 2x2
save(sheet([beast[4], beast[1], beast[3], beast[2]], 2, 640), ART / "frontier-creatures.jpg")
save(sheet([named[8], named[9], named[12], named[2]], 2, 640), ART / "northern-monsters.jpg")

# --- frontier location singles + warden portraits (1x1 sheets) ---
for name, tile in [("saltveil", loc[1]), ("starfall", loc[4]), ("glassfire", loc[0]),
                   ("moonroot", loc[7]), ("sable", loc[2])]:
    save(ImageOps.fit(tile, (1024, 1024)), ART / f"{name}.jpg")
for name, tile in [("saltveil-warden", named[5]), ("starfall-warden", named[0]), ("glassfire-warden", named[1])]:
    save(ImageOps.fit(tile, (1024, 1024)), ART / f"{name}.jpg")

# --- ashforge engine -> bloom engine (conservatory heart crop of cover) ---
w, h = cover.size
engine = cover.crop((int(w*.30), int(h*.08), int(w*.82), int(h*.60)))
save(ImageOps.fit(engine, (1024, 1024)), ART / "ashforge-engine.png")

# --- seven ground textures: biome grades of the mossy-marble texture ---
def grade(img, tint, sat=1.0, bright=1.0, flip=False, box=None):
    im = img.crop(box) if box else img.copy()
    if flip:
        im = ImageOps.mirror(im)
    im = ImageOps.fit(im, (1024, 1024))
    im = ImageEnhance.Color(im).enhance(sat)
    im = ImageEnhance.Brightness(im).enhance(bright)
    overlay = Image.new("RGB", im.size, tint)
    return Image.blend(im, overlay, 0.22)

gw, gh = ground.size
save(grade(ground, (216, 180, 190), .55, 1.05), OUT / "assets/volcanic-ash.jpg")                    # petal ash
save(grade(ground, (232, 190, 110), 1.15, 1.08, box=(0, 0, gw*2//3, gh*2//3)), ART / "crown-cinders.jpg")  # pollen gold
save(grade(ground, (20, 70, 66), 1.1, .72, flip=True), ART / "fen-mud.jpg")                          # lily fen
save(grade(ground, (24, 84, 48), 1.25, .8, box=(gw//3, gh//3, gw, gh)), ART / "moonroot-loam.jpg")  # root loam
save(grade(ground, (190, 225, 245), .45, 1.18, flip=True, box=(0, gh//3, gw*2//3, gh)), ART / "rime-ground.jpg")  # frostbloom
save(grade(ground, (210, 215, 205), .8, 1.0), ART / "ruin-stone.jpg")                                # marble ruin
save(grade(ground, (238, 205, 165), .9, 1.12, box=(gw//3, 0, gw, gh*2//3)), ART / "sable-sand.jpg") # pearl sand

# --- contact sheet of every reskinned world asset ---
files = sorted(OUT.rglob("*.jpg")) + sorted(OUT.rglob("*.png"))
cols, t = 6, 300
rows = (len(files) + cols - 1) // cols
contact = Image.new("RGB", (cols*t, rows*t), (6, 18, 20))
for i, f in enumerate(files):
    contact.paste(ImageOps.fit(Image.open(f).convert("RGB"), (t, t)), ((i % cols)*t, (i//cols)*t))
contact.save(SRC / "bloomveil-all-world-assets-contact-sheet.jpg", quality=88)
print("TOTAL FILES", len(files))
