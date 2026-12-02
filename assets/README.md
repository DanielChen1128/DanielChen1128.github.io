# Visual asset provenance

## Theme and character art

- Palette: the owner's local `mandalorian-grogu.json` theme (charcoal, steel, Grogu green, gold and copper).
- `characters/`: copied from the owner's local GPU Hub pixel-art pack, at their request. Mandalorian / Grogu inspired fan styling; no official franchise affiliation is implied.

## Organization marks

Used only to identify the owner's education and experience; no endorsement is implied. Original colors are retained on white tiles.

- `logos/ntu.png`: National Taiwan University emblem from the [official NTU emblem page](https://www.ntu.edu.tw/about/emblem.html) (`/images/about/emblem_1.png`). Also used for DISP Lab, whose independent logo was not located.
- `logos/bioasp.jpg`: [Bio-ASP Lab official logo](https://bio-asplab.citi.sinica.edu.tw/assets/img/logo.jpg).
- `logos/inventec.svg`: [Inventec AI Center official logo](https://ai.inventec.com/wp-content/uploads/2022/07/LOGO-TCV3.svg).
- `logos/leaderg.svg`: [LEADERG official logo](https://www.leaderg.com/tw/image/navbar/logo.svg).

## Research illustrations

The following earlier design assets are retained but are no longer displayed on the website.

- `work/seamlessedit.webp`: resized overview from the owner's [SeamlessEdit project page](https://danielchen1128.github.io/SeamlessEdit/model.png).
- `work/guitar.webp`: resized Music2Latent diagram from the coauthor's [Guitar Tone Morphing project page](https://brianchen1120.github.io/project/tonemorphing/src/M2L.png).
- `work/ecgguard.svg`, `steering.svg`, `tsmd.svg`, `bloodroot.svg`: original website-only conceptual schematics of the named works. These are not paper figures or quantitative results. The TSMD salience curve is illustrative, not measured data.

All images are served locally; the site does not depend on external logo or image requests at runtime.

## Conference map

- `conferences/world.svg`: equirectangular map (longitude -25° to 180°, latitude 72° to -48°) generated from [world.geo.json](https://github.com/johan/world.geo.json) country polygons (Natural Earth-derived data). Pins are HTML buttons positioned by percentage over it; hover, keyboard focus or a tap reveals the place, conference and year. Shanghai/Suzhou and Tokyo/Osaka are too close to separate at this scale, so each pair shares one pin that lists both. Locations and attendance were explicitly confirmed by the owner; they are not inferred from publication venues.
