const { spawn } = require("child_process");
const path = require("path");

const root = path.resolve(__dirname, "..");
const processes = [
  spawn(process.execPath, [path.join(root, "node_modules/json-server/lib/bin.js"), "data.json", "--port", "3001"], { cwd: root, stdio: "inherit" }),
  spawn(process.execPath, [path.join(root, "node_modules/react-scripts/bin/react-scripts.js"), "start"], { cwd: root, stdio: "inherit" })
];
let stopping = false;
function stop(code) {
  if (stopping) return;
  stopping = true;
  for (const child of processes) child.kill();
  process.exitCode = code;
}
for (const child of processes) {
  child.on("error", () => stop(1));
  child.on("exit", code => stop(code || 0));
}
process.on("SIGINT", () => stop(0));
process.on("SIGTERM", () => stop(0));
