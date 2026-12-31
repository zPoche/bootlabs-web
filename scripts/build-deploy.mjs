// Baut den statischen Export und kopiert ihn nach deploy/ (Plesk-Dokumentenroot).
// Behalten werden nur handgepflegte Dateien: api/, favicon.svg und .htaccess.
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, readdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "out");
const deploy = join(root, "deploy");
const preserved = new Set(["api", "favicon.svg", ".htaccess"]);

rmSync(out, { recursive: true, force: true });
const build = spawnSync("npx", ["next", "build"], { cwd: root, stdio: "inherit" });
if (build.status !== 0) process.exit(build.status ?? 1);

if (!existsSync(join(out, "index.html"))) {
  console.error("out/index.html fehlt – Export fehlgeschlagen, deploy/ bleibt unverändert.");
  process.exit(1);
}

for (const name of readdirSync(deploy)) {
  if (!preserved.has(name)) rmSync(join(deploy, name), { recursive: true, force: true });
}

for (const name of readdirSync(out)) {
  if (preserved.has(name)) {
    console.warn(`Übersprungen (geschützt in deploy/): ${name}`);
    continue;
  }
  cpSync(join(out, name), join(deploy, name), { recursive: true });
}

console.log("deploy/ aktualisiert. Bitte Änderungen committen.");
