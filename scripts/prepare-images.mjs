import { readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";

const root = path.resolve("public/images/temporary");
const images = JSON.parse(await readFile(new URL("./temporary-images.json", import.meta.url), "utf8"));
const report = [];
for (const image of images) {
  const bytes = await readFile(path.join(root, image.file));
  if (
    bytes.length < 1024 ||
    bytes.length > 4000000 ||
    bytes.toString("ascii", 0, 4) !== "RIFF" ||
    bytes.toString("ascii", 8, 12) !== "WEBP" ||
    bytes.readUInt32LE(4) + 8 !== bytes.length
  ) {
    throw new Error("Invalid WebP image " + image.file);
  }
  report.push({
    ...image,
    bytes: bytes.length,
    sha256: createHash("sha256").update(bytes).digest("hex"),
  });
}
await writeFile(path.join(root, "sources.json"), JSON.stringify(report, null, 2));
