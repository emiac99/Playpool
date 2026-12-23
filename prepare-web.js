const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const web = path.join(root, "www");

if (!fs.existsSync(path.join(root, "index.html"))) {
  throw new Error("PoolPlay index.html was not found.");
}

fs.mkdirSync(web, { recursive: true });

const files = [
  "index.html",
  "admin.html",
  "style.css",
  "app.js",
  "ads.js",
  "supabase-config.js"
];

for (const file of files) {
  const source = path.join(root, file);

  if (!fs.existsSync(source)) {
    throw new Error("Missing PoolPlay file: " + file);
  }

  fs.copyFileSync(source, path.join(web, file));
}

console.log("PoolPlay web files prepared successfully.");