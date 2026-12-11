// Nhận webhook "push" từ GitHub và chạy auto-deploy. Không cần thư viện ngoài.
// Chạy trên VPS bằng PM2 (xem docs/huong-dan-auto-deploy.md):
//   pm2 start /www/massage-anyen/webhook-server.cjs --name massage-anyen-webhook
// Nginx chuyển https://spakhiemthianyen.com/hooks/deploy → 127.0.0.1:9010
"use strict";
const http = require("http");
const crypto = require("crypto");
const fs = require("fs");
const { spawn } = require("child_process");

const BASE = process.env.DEPLOY_BASE || "/www/massage-anyen";
const PORT = Number(process.env.PORT || 9010);
const BRANCH_REF = "refs/heads/" + (process.env.DEPLOY_BRANCH || "main");
const SCRIPT = `${BASE}/auto-deploy.sh`;
const LOG = `${BASE}/deploy.log`;
// Secret nằm trong file riêng (chmod 600), không đưa vào git hay cấu hình PM2.
const SECRET = fs.readFileSync(process.env.SECRET_FILE || `${BASE}/shared/webhook-secret`, "utf8").trim();
if (SECRET.length < 32) throw new Error("Webhook secret quá ngắn (cần ≥ 32 ký tự)");

let running = false;
let pending = false;

function log(line) {
  fs.appendFileSync(LOG, `[${new Date().toISOString()}] ${line}\n`);
}

function deploy(reason) {
  if (running) {
    pending = true; // đang build: chạy thêm đúng 1 lần nữa khi xong
    log(`Đang deploy, xếp hàng: ${reason}`);
    return;
  }
  running = true;
  log(`===== BẮT ĐẦU deploy: ${reason}`);
  const out = fs.openSync(LOG, "a");
  const child = spawn("bash", [SCRIPT], { stdio: ["ignore", out, out], env: process.env });
  child.on("close", (code) => {
    fs.closeSync(out);
    log(`===== KẾT THÚC deploy (exit ${code}) ${code === 0 ? "THÀNH CÔNG" : "LỖI – web vẫn chạy bản cũ"}`);
    running = false;
    if (pending) {
      pending = false;
      deploy("push mới trong lúc build");
    }
  });
}

function validSignature(body, header) {
  if (!header || !header.startsWith("sha256=")) return false;
  const expected = Buffer.from("sha256=" + crypto.createHmac("sha256", SECRET).update(body).digest("hex"));
  const got = Buffer.from(header);
  return got.length === expected.length && crypto.timingSafeEqual(got, expected);
}

const server = http.createServer((req, res) => {
  const send = (status, text) => {
    res.writeHead(status, { "Content-Type": "text/plain; charset=utf-8" });
    res.end(text);
  };
  if (req.method !== "POST" || req.url !== "/hooks/deploy") return send(404, "Not found");

  const chunks = [];
  let size = 0;
  req.on("data", (c) => {
    size += c.length;
    if (size > 5 * 1024 * 1024) req.destroy();
    else chunks.push(c);
  });
  req.on("end", () => {
    const body = Buffer.concat(chunks);
    if (!validSignature(body, req.headers["x-hub-signature-256"])) {
      log("Từ chối: sai chữ ký");
      return send(401, "Bad signature");
    }
    const event = req.headers["x-github-event"];
    if (event === "ping") return send(200, "pong");
    if (event !== "push") return send(202, `Bỏ qua sự kiện ${event}`);

    let payload;
    try {
      payload = JSON.parse(body.toString("utf8"));
    } catch {
      return send(400, "Bad JSON");
    }
    if (payload.ref !== BRANCH_REF) return send(202, `Bỏ qua nhánh ${payload.ref}`);

    const commit = payload.head_commit ? `${payload.head_commit.id.slice(0, 7)} ${payload.head_commit.message.split("\n")[0]}` : "";
    deploy(`push ${commit}`);
    send(202, "Đã nhận, đang deploy");
  });
});

server.listen(PORT, "127.0.0.1", () => log(`Webhook lắng nghe 127.0.0.1:${PORT}, nhánh ${BRANCH_REF}`));
