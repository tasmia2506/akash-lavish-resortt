// The owner's best photographs of the resort (December 2026). Each one replaces the
// picture published under that id, so every page using the id shows the new one.
// Usage: node scripts/resort-photos.mjs   (also run at the end of `npm run media`)
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import sharp from "sharp";

// Large photographs: keep memory use low.
sharp.cache(false);
sharp.concurrency(1);

// A bare name is a file in public/images/resort; anything with a slash is a full path.
const src = (name) => (name.includes("/") ? name : `public/images/resort/${name}.jpg`);
// Crops are fractions of the picture: [left, top, width, height].
// The edited pictures carry a sparkle in the bottom right corner, which the crop removes.
const NO_MARK = [0, 0, 1, 0.885];

/** [id, source, alt, options] */
const photos = [
  // Maison de Verre
  ["glass-house-sunset", "aframe-sunset", "Maison de Verre, the A-frame glass house among palms under an evening sky", { light: 1.1, rich: true }],
  ["glass-house-bedroom", "aframe-bedroom", "Inside Maison de Verre, a double bed under the sloping roof and a ladder up to the loft", { crop: [0, 0.2, 1, 0.75] }],
  // La Maison Rouge
  ["rouge-bedroom", "cottage-bedroom", "La Maison Rouge bedroom with a double bed, brick walls and a table by the window"],
  ["rouge-bed", "cottage-bed", "A freshly made double bed against the red brick wall of La Maison Rouge", { crop: [0, 0.18, 1, 0.76], light: 1.08 }],
  ["rouge-table", "cottage-table", "A round wooden table with two chairs inside La Maison Rouge", { crop: [0, 0.18, 1, 0.76] }],
  ["rouge-night", "cottage-night", "La Maison Rouge at nightfall, its window and porch lamp glowing under dark palms", { crop: [0, 0.12, 1, 0.8], light: 1.12 }],
  // Le Rocher Villa
  ["villa-garden", "villa", "Le Rocher Villa raised on stilts above a rocky bank among mango and palm trees", { rich: true }],
  // Lake
  ["lake-sunset-hills", "lake-sunset", "The sun setting behind wooded hills, with its light across the lake", { light: 1.15 }],
  ["lake-palms", "lake-through-palms", "The lake seen between tall coconut palms from the resort garden", { light: 1.22, rich: true }],
  // Pool and grounds
  ["pool", "pool", "The blue swimming pool with loungers, lawn and coconut palms", { crop: NO_MARK }],
  ["pool-wide", "pool", "The blue swimming pool with loungers, lawn and coconut palms", { crop: [0.2, 0.17, 0.8, 0.66] }],
  ["garden-path", "garden-walk", "A paved path past the glass house and brick cottages, with loungers under the mango trees", { crop: NO_MARK }],
  // Rope course cards
  ["act-zipline", "public/media/ropes-palms.webp", "Rope course lines strung between tall palms at the resort", { crop: [0, 0.2, 1, 0.65], light: 1.1 }],
  ["act-vine", "rope-trees", "Ropes strung through the mango trees at the resort", { light: 1.35, rich: true }],
  ["act-hanging-bridge", "rope-planks", "The hanging plank bridge running between the palms", { crop: [0.42, 0.4, 0.58, 0.55], rich: true }],
  ["act-burma-bridge", "rope-tower", "A rope course platform and lines among the coconut palms", { crop: [0, 0.2, 1, 0.65] }],
  ["act-beam", "rope-lines", "A high line stretched between trees above the resort lawn", { rich: true }],
  ["act-thrill", "rope-planks", "Planks and ropes of the course seen from above", { crop: [0.25, 0, 0.75, 0.55], rich: true }],
  // Games and pool cards
  ["act-cricket", "lawn-shade", "The open lawn under mango trees where games are played", { crop: [0, 0.25, 1, 0.65], light: 1.08 }],
  ["act-badminton", "net-dusk", "A net set up on the lawn under the trees", { crop: [0, 0.22, 1, 0.65], light: 1.7 }],
  ["act-throwball", "court", "The paved play court among the mango trees", { light: 1.08, rich: true }],
  ["act-volleyball", "lawn-net", "A net strung across the shaded lawn", { crop: [0, 0.15, 1, 0.65], light: 1.05 }],
  ["act-swim", "pool", "Clear blue water in the resort pool", { crop: [0.38, 0.3, 0.62, 0.5] }],
  // Water and trail cards: the resort's own lake
  ["act-boating", "public/media/film-poster.webp", "A boat on the lake beside the resort in evening light"],
  ["act-kayaking", "lake-fronds", "Calm water beside the resort, framed by palm leaves", { crop: [0, 0.3, 1, 0.65], light: 1.05 }],
  ["act-banana", "lake-evening", "The lake and hills beside the resort at sunset", { crop: [0.1, 0, 0.8, 1], light: 1.12 }],
  ["act-standing", "public/media/lake-pink-dusk.webp", "Pink evening light on the lake", { light: 1.08 }],
  ["act-speedboat", "public/media/lake-reflections.webp", "Open water and reeds at the lake edge"],
  ["act-jetski", "public/media/lake-dusk-fronds.webp", "The wide lake at dusk with the hills behind", { light: 1.15 }],
  ["act-trekking", "public/media/stone-steps.webp", "Stone steps climbing between palms and green trees"],
  // Day Out Packages: each package's first picture is its cover.
  ["mood-horizon-mirror", "lake-sunset", "Sunset over the lake and hills beside the resort", { light: 1.15, rich: true }],
  ["mood-horizon-island", "dusk-palms", "Palms against an orange evening sky by the lake", { light: 1.2 }],
  ["mood-horizon-boat", "public/media/film-poster.webp", "A boat on the lake under a golden sky"],
  ["mood-dawn-kayak", "lake-through-palms", "The lake seen between coconut palms from the garden", { light: 1.22, rich: true }],
  ["mood-dawn-mist", "lawn-chairs", "Cane chairs on the lawn beside a stepping-stone path", { crop: NO_MARK }],
  ["mood-dusk-hills", "lake-evening", "Evening light on the lake and hills", { light: 1.1 }],
  ["mood-evening-boats", "firepit", "The campfire circle and benches under the mango trees", { crop: NO_MARK, light: 1.05 }],
  ["mood-evening-fire", "night-lights", "The cottages lit up at night under the palms", { light: 1.15 }],
  ["mood-evening-row", "dining-hall", "The open-sided dining hall with tables laid for guests", { crop: NO_MARK }],
  ["mood-golden-leaves", "pool", "The resort pool and loungers in late afternoon sun", { crop: NO_MARK }],
  ["mood-golden-forest", "garden-walk", "The garden path past the cottages in warm light", { crop: NO_MARK }],
  ["mood-golden-palms", "dusk-silhouette", "Coconut palms against a glowing evening sky", { light: 1.6 }],
  // The owner's newer photographs (11 December 2026).
  ["glass-house-exterior", "new-glass-house", "Maison de Verre, the A-frame glass house lit from inside under a pink evening sky", { fresh: true }],
  ["about-resort-path", "new-resort-path", "The A-frame glass house and red brick cottages beside a red earth path under mango trees", { light: 1.15, fresh: true }],
  ["rouge-cottages", "new-cottages", "The glass house and red brick cottages beneath tall coconut palms", { light: 1.12, fresh: true }],
  ["villa-exterior", "new-rock-house", "Le Rocher Villa raised on stilts above a rocky bank among mango and palm trees", { light: 1.08, fresh: true }],
  ["ropes-palms", "new-ropes", "The rope course with its platforms and plank bridge among tall coconut palms", { fresh: true }],
  ["lake-dusk-fronds", "new-lake", "Palm fronds framing the still lake and a dark hill ridge at sunset", { fresh: true }],
  ["mango-lawn", "new-property", "A shaded lawn with hanging lanterns beneath dense mango trees", { light: 1.35, fresh: true }],
  // Package covers supplied by the owner. The crops keep the people in frame and drop the sparkle.
  ["pack-zipline", "pack-zipline", "A guest smiling as she rides the zip line past a wooden tower and palms", { crop: [0, 0.25, 1, 0.55] }],
  ["pack-pool", "pack-pool", "Friends splashing each other in the pool under palms and parasols", { crop: [0, 0.35, 1, 0.55] }],
  ["pack-kayak", "pack-kayak", "Two guests paddling a yellow kayak on the lake below green hills", { crop: [0, 0.29, 1, 0.55] }],
  ["pack-volleyball", "pack-volleyball", "Friends playing volleyball on the lawn under a blue sky", { crop: [0, 0.31, 1, 0.55] }],
];

export async function addResortPhotos(manifest) {
  for (const [id, name, alt, { crop, light, rich, fresh } = {}] of photos) {
    // Read as bytes, so no extra re-compression before editing.
    let buffer = readFileSync(src(name));
    if (crop) {
      const { width, height } = await sharp(buffer).metadata();
      const [x, y, w, h] = crop;
      buffer = await sharp(buffer)
        .extract({ left: Math.round(x * width), top: Math.round(y * height), width: Math.floor(w * width), height: Math.floor(h * height) })
        .toBuffer();
    }
    let image = sharp(buffer).rotate().resize({ width: 2400, height: 2400, fit: "inside", withoutEnlargement: true });
    if (light || rich) image = image.modulate({ brightness: light ?? 1, saturation: rich ? 1.28 : 1.06 });
    // Phone shots taken in flat light: deepen the shadows to clear the haze.
    if (rich) image = image.linear(1.16, -17);
    const { data, info } = await image.sharpen({ sigma: 0.6 }).webp({ quality: 84 }).toBuffer({ resolveWithObject: true });
    // A new file name, so browsers do not keep showing the old picture.
    const file = `/media/resort-${id}${fresh ? "-3" : rich ? "-2" : ""}.webp`;
    writeFileSync(`public${file}`, data);
    const blur = await sharp(data).resize(16).webp({ quality: 40 }).toBuffer();
    manifest[id] = { src: file, width: info.width, height: info.height, blur: `data:image/webp;base64,${blur.toString("base64")}`, alt };
  }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const file = "src/data/media.generated.json";
  const manifest = JSON.parse(readFileSync(file, "utf8"));
  await addResortPhotos(manifest);
  writeFileSync(file, JSON.stringify(manifest, null, 2) + "\n");
  console.log(`${photos.length} resort photos published`);
}
