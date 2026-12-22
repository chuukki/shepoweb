import fs from "node:fs";
import path from "node:path";

const imagesDir = path.resolve("images");
const manifestPath = path.join(imagesDir, "photos.json");

const existing = fs.existsSync(manifestPath)
  ? JSON.parse(fs.readFileSync(manifestPath, "utf8"))
  : [];
const byFile = new Map(existing.map((entry) => [entry.file, entry]));

const photoFiles = fs
  .readdirSync(imagesDir)
  .filter((name) => /^photo-\d+\.jpg$/i.test(name))
  .sort((a, b) => Number(a.match(/\d+/)[0]) - Number(b.match(/\d+/)[0]));

const synced = photoFiles.map((file) => {
  const prev = byFile.get(file);
  return (
    prev ?? {
      file,
      caption: `Description for ${file}`,
      location: "N/A",
      coatOfArms: ""
    }
  );
});

fs.writeFileSync(manifestPath, JSON.stringify(synced, null, 2) + "\n");

