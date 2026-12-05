// Usage: node render.mjs <pdf> <outDir> [scale]
// Writes slide-NN.png, slide-NN.txt and pages.json into outDir.
import * as mupdf from "mupdf";
import fs from "node:fs";
import path from "node:path";

const [pdf, outDir, scaleArg] = process.argv.slice(2);
if (!pdf || !outDir) {
  console.error("usage: node render.mjs <pdf> <outDir> [scale]");
  process.exit(1);
}
// 2x keeps ∧ ∨ ↔ ⊻ ¬ and overbars legible on 16:9 slides (see SKILL.md).
const scale = Number(scaleArg ?? 2);

fs.mkdirSync(outDir, { recursive: true });
const doc = mupdf.Document.openDocument(fs.readFileSync(pdf), "application/pdf");
const pages = doc.countPages();
for (let i = 0; i < pages; i++) {
  const n = String(i + 1).padStart(2, "0");
  const page = doc.loadPage(i);
  const pix = page.toPixmap(mupdf.Matrix.scale(scale, scale), mupdf.ColorSpace.DeviceRGB, false, true);
  fs.writeFileSync(path.join(outDir, `slide-${n}.png`), pix.asPNG());
  fs.writeFileSync(path.join(outDir, `slide-${n}.txt`), page.toStructuredText().asText());
}
fs.writeFileSync(path.join(outDir, "pages.json"), JSON.stringify({ pdf: path.basename(pdf), pages }));
console.log(`${path.basename(pdf)}: ${pages} pages -> ${outDir}`);
