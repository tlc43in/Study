/* Chuẩn bị phát hành (Node.js ≥ 18, không cần thư viện ngoài). Chạy: node tools/build.js
   - Kiểm tra mọi file index.html tham chiếu đều tồn tại.
   - Ghi vào sw.js: danh sách file lưu offline (kể cả KaTeX, font, icon) và tên bộ nhớ đệm
     = phiên bản manifest.json + mã băm nội dung → mỗi lần nội dung đổi, học sinh nhận bản mới. */
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const root = path.join(__dirname, "..");
const read = (p) => fs.readFileSync(path.join(root, p));
const list = (dir, re) => fs.readdirSync(path.join(root, dir)).filter((f) => re.test(f)).sort().map((f) => dir + "/" + f);

const html = read("index.html").toString("utf8");
const refs = [...html.matchAll(/(?:src|href)="([^"#:]+)"/g)].map((m) => m[1]);
const missing = refs.filter((p) => !fs.existsSync(path.join(root, p)));
if (missing.length) { console.error("Thiếu file:", missing); process.exit(1); }

const files = [
  "index.html", "styles.css", "manifest.webmanifest",
  ...list("data", /\.js$/), ...list("js", /\.js$/), ...list("icons", /\.png$/),
  "vendor/katex/katex.min.css", "vendor/katex/katex.min.js", "vendor/katex/auto-render.min.js",
  ...list("vendor/katex/fonts", /\.woff2$/)
];
const hash = crypto.createHash("sha256");
files.forEach((f) => hash.update(read(f)));
const version = JSON.parse(read("manifest.json")).version;
const cache = `studyai-lop3-kntt-${version}-${hash.digest("hex").slice(0, 8)}`;
let sw = read("sw.js").toString("utf8");
sw = sw.replace(/const CACHE_NAME = "[^"]*";/, `const CACHE_NAME = "${cache}";`);
sw = sw.replace(/const ASSETS = \[[\s\S]*?\];/, "const ASSETS = [\n  \"./\",\n" + files.map((f) => `  "./${f}"`).join(",\n") + "\n];");
fs.writeFileSync(path.join(root, "sw.js"), sw);
console.log(`sw.js: ${files.length + 1} file lưu offline · bộ nhớ đệm ${cache}`);
