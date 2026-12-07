const path = require("node:path");
const { spawn } = require("node:child_process");

const root = path.resolve(__dirname, "..");
const apps = [
  {
    name: "ServiceNest API",
    cwd: path.join(root, "backend"),
    entry: path.join(root, "backend", "server.js"),
  },
  {
    name: "ServiceNest frontend",
    cwd: path.join(root, "frontend"),
    entry: path.join(
      root,
      "frontend",
      "node_modules",
      "react-scripts",
      "scripts",
      "start.js",
    ),
  },
];

const children = [];
let stopping = false;

function stopAll(signal, exitCode) {
  if (stopping) return;
  stopping = true;
  process.exitCode = exitCode;
  for (const child of children) {
    if (child.exitCode === null && child.signalCode === null) {
      child.kill(signal);
    }
  }
}

for (const app of apps) {
  const child = spawn(process.execPath, [app.entry], {
    cwd: app.cwd,
    stdio: "inherit",
  });
  children.push(child);

  child.on("error", (error) => {
    console.error(`${app.name} failed to start: ${error.message}`);
    stopAll("SIGTERM", 1);
  });

  child.on("exit", (code, signal) => {
    if (!stopping) {
      console.error(
        `${app.name} stopped unexpectedly (${signal || `exit code ${code}`}).`,
      );
      stopAll("SIGTERM", code || 1);
    }
  });
}

process.on("SIGINT", () => stopAll("SIGINT", 0));
process.on("SIGTERM", () => stopAll("SIGTERM", 0));
