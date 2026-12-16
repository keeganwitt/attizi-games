import { copyFile, cp, mkdir, realpath, rm } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const project = await realpath(fileURLToPath(new URL("../", import.meta.url)));
const dist = join(project, "dist");
const bundle = join(dist, "native");

await mkdir(dist, { recursive: true });
const existingBundle = await realpath(bundle).catch((error) => {
  if (error.code !== "ENOENT") throw error;
  return bundle;
});
if (await realpath(dist) !== dist || existingBundle !== bundle) {
  throw new Error("The native output directory must be inside this checkout.");
}

await rm(bundle, { recursive: true, force: true });
await cp(join(project, "public"), bundle, { recursive: true });
await copyFile(join(project, "LICENSE"), join(bundle, "LICENSE.txt"));
await copyFile(join(project, "node_modules", "@capacitor", "core", "LICENSE"), join(bundle, "CAPACITOR-LICENSE.txt"));
