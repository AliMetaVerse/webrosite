// Starts the Next.js dev server and opens the default browser once it's ready.
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import process from "node:process";

// Run Next's CLI entry with this same Node binary. Going through `next.cmd`
// needs `shell: true` on Windows, and passing an args array to a shell is what
// triggers Node's DEP0190 warning (the args are concatenated, not escaped).
const nextBin = createRequire(import.meta.url).resolve("next/dist/bin/next");

const child = spawn(
  process.execPath,
  [nextBin, "dev", ...process.argv.slice(2)],
  {
    cwd: process.cwd(),
    stdio: ["inherit", "pipe", "inherit"],
  },
);

let opened = false;

function openBrowser(url) {
  if (opened) return;
  opened = true;

  const platform = process.platform;
  const command =
    platform === "win32" ? "cmd" : platform === "darwin" ? "open" : "xdg-open";
  const args =
    platform === "win32" ? ["/c", "start", "", url] : [url];

  spawn(command, args, { stdio: "ignore", detached: true }).unref();
}

child.stdout.on("data", (chunk) => {
  const text = chunk.toString();
  process.stdout.write(text);

  const match = text.match(/(https?:\/\/localhost:\d+[^\s]*)/i);
  if (match) {
    openBrowser(match[1]);
  }
});

child.on("exit", (code) => process.exit(code ?? 0));

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => child.kill(signal));
}
