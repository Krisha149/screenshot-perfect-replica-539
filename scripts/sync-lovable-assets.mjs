import { readdir, readFile, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const assetsDir = path.join(root, "src", "assets");
const publicDir = path.join(root, "public");
const assetOrigin = "https://screenshot-perfect-replica-539.lovable.app";
const metadataFiles = (await readdir(assetsDir)).filter((file) => file.endsWith(".asset.json"));

for (const metadataFile of metadataFiles) {
  const metadata = JSON.parse(await readFile(path.join(assetsDir, metadataFile), "utf8"));
  if (
    typeof metadata.url !== "string" ||
    !metadata.url.startsWith("/__l5e/assets-v1/") ||
    !Number.isSafeInteger(metadata.size) ||
    metadata.size <= 0
  ) {
    throw new Error(`Invalid asset metadata in ${metadataFile}`);
  }

  const response = await fetch(new URL(metadata.url, assetOrigin));
  if (!response.ok) {
    throw new Error(`Failed to download ${metadata.original_filename}: HTTP ${response.status}`);
  }

  const data = Buffer.from(await response.arrayBuffer());
  if (data.length !== metadata.size) {
    throw new Error(
      `Unexpected size for ${metadata.original_filename}: expected ${metadata.size}, got ${data.length}`,
    );
  }

  const destination = path.join(publicDir, metadata.url.slice(1));
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, data);
  console.log(`Downloaded ${metadata.original_filename} (${data.length} bytes)`);
}
