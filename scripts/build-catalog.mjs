import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const sourceRoot = process.argv[2];
if (!sourceRoot) throw new Error("Usage: node scripts/build-catalog.mjs <ReunionTurtles directory>");

const csv = await readFile(path.join(sourceRoot, "data.csv"), "utf8");
const lines = csv.replace(/^\uFEFF/, "").trim().split(/\r?\n/);
const headers = lines.shift().split(",");
const rows = lines.map((line) => Object.fromEntries(headers.map((header, index) => [header, line.split(",")[index]])));
const groups = new Map();

for (const row of rows) {
  const key = `${row.Species}:${row.Turtle_ID}`;
  const turtle = groups.get(key) ?? {
    id: `${row.Species.toLowerCase()}-${row.Turtle_ID.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`,
    name: row.Turtle_ID,
    species: row.Species,
    sightings: new Map(),
  };
  const [month, day, year] = row.Date.split("/").map(Number);
  const date = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  const sighting = turtle.sightings.get(date) ?? { date, year, photos: {} };
  const side = path.parse(row.Photo_name).name.endsWith("_L") ? "left" : "right";
  sighting.photos[side] = {
    side,
    path: ["", "turtles", row.Species, row.Turtle_ID, String(year), row.Photo_name]
      .map((segment, index) => (index < 2 ? segment : encodeURIComponent(segment))).join("/"),
    po: Number(row.PO),
    idCodes: row.ID_Code.split(";").filter(Boolean),
  };
  turtle.sightings.set(date, sighting);
  groups.set(key, turtle);
}

const turtles = [...groups.values()].map((turtle) => {
  const sightings = [...turtle.sightings.values()].sort((a, b) => b.date.localeCompare(a.date));
  return {
    id: turtle.id,
    name: turtle.name,
    species: turtle.species,
    firstYear: Math.min(...sightings.map((s) => s.year)),
    lastYear: Math.max(...sightings.map((s) => s.year)),
    primaryPhoto: sightings.find((s) => s.photos.left)?.photos.left?.path ?? sightings[0].photos.right.path,
    sightings,
  };
}).sort((a, b) => a.name.localeCompare(b.name));

await mkdir("app/data", { recursive: true });
await writeFile("app/data/turtles.json", `${JSON.stringify(turtles, null, 2)}\n`);
console.log(`Generated ${turtles.length} turtles from ${rows.length} photos.`);
