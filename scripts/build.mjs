// Copies the static site into dist/, the folder Netlify publishes.
import { cp, mkdir, rm } from "node:fs/promises";

const files = ["index.html", "styles.css", "app.js"];

await rm("dist", { recursive: true, force: true });
await mkdir("dist");
for (const file of files) {
  await cp(file, `dist/${file}`);
}
console.log(`Built dist/ (${files.join(", ")})`);
