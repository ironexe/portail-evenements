const fs = require("fs");
const html = fs.readFileSync("index.html", "utf8");

const checks = [
  ["titre « Événements » présent", html.includes("Événements")],
  ["au moins 3 événements", (html.match(/class="event"/g) || []).length >= 3],
  ["balise <title> présente", html.includes("<title>")],
];

let failed = false;
for (const [name, ok] of checks) {
  console.log((ok ? "OK    " : "ECHEC ") + name);
  if (!ok) failed = true;
}
process.exit(failed ? 1 : 0);