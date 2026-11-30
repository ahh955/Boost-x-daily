import * as fs from "node:fs";
import * as path from "node:path";

function main(): void {
  const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

  const sourcePath = path.join(botDir, "POSTS.json");
  const destPath = path.join(outDir, "POSTS.json");

  const bytes = fs.readFileSync(sourcePath);
  const parsed = JSON.parse(bytes.toString("utf8")) as unknown;
  if (
    typeof parsed !== "object" ||
    parsed === null ||
    !Array.isArray((parsed as { posts?: unknown }).posts)
  ) {
    throw new Error("POSTS.json must contain a posts array");
  }

  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(destPath, bytes);
}

main();
