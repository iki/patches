import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import * as http from "node:http";
import * as https from "node:https";
import { tmpdir } from "node:os";
import { basename, dirname, join, resolve } from "node:path";
import { setTimeout as wait } from "node:timers/promises";
import { pathToFileURL } from "node:url";

const runtime = process.versions.bun;
assert.ok(["1.4.2", "1.4.5", "1.5.0"].includes(runtime), "Run with Bun 1.4.2, 1.4.5 or 1.5.0");
assert.equal(process.argv.length, 4, "Pass the unpatched npm package and Portless release source directories");
const packageRoot = resolve(process.argv[2]);
const releaseRoot = resolve(process.argv[3]);
const manifest = JSON.parse(readFileSync(join(packageRoot, "package.json"), "utf8"));
assert.equal(manifest.name, "portless");
assert.equal(manifest.version, "0.19.0");
const git = (...args) => execFileSync("git", ["-C", releaseRoot, ...args], {
  encoding: "utf8", timeout: 10000, windowsHide: true,
}).trim();
assert.equal(git("rev-parse", "HEAD"), "c67c4220f8e0442144f8f52470b79ed675e16d31");
assert.equal(git("status", "--porcelain", "--untracked-files=normal", "--", "packages/portless/src"), "");

const { createProxyServer } = await import(pathToFileURL(join(packageRoot, "dist/index.js")).href);
const { CertIssuer, ensureCerts } = await import(pathToFileURL(join(releaseRoot, "packages/portless/src/certs.ts")).href);

function listen(server) {
  return new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      server.off("error", reject);
      resolve(server.address().port);
    });
  });
}

function request(port, name, ca) {
  return new Promise((resolve, reject) => {
    const req = https.get({
      hostname: "127.0.0.1", port, servername: name, ca, agent: false, rejectUnauthorized: true,
      headers: { Host: name, Accept: "application/json" },
    }, (response) => {
      let body = "";
      response.setEncoding("utf8");
      response.on("data", (chunk) => { body += chunk; });
      response.on("end", () => resolve({ status: response.statusCode, body }));
      response.on("error", reject);
    });
    const timer = setTimeout(() => req.destroy(new Error("TLS request timed out")), 15000);
    req.once("close", () => clearTimeout(timer));
    req.on("error", reject);
  });
}

const state = mkdtempSync(join(tmpdir(), "portless-0-19-0-"));
const body = "portless TLS test";
const backend = http.createServer((_req, res) => res.end(body));
const sockets = new Set();
let connectionCount = 0;
backend.on("connection", (socket) => {
  connectionCount++;
  sockets.add(socket);
  socket.on("close", () => sockets.delete(socket));
});
let proxy;
try {
  const tlds = ["localhost", "preview"];
  const { caPath } = ensureCerts(state, { tlds });
  const ca = readFileSync(caPath);
  const backendPort = await listen(backend);
  const first = "nested.app.localhost";
  const second = "updated.app.preview";
  const routes = [{ hostname: first, port: backendPort }];
  const issuer = new CertIssuer({
    stateDir: state, tlds, getAllowedHostnames: () => routes.map((route) => route.hostname),
    allowWildcards: false, allowEphemeralUnregistered: true,
  });
  const attempts = new Map();
  const issuerErrors = new Map();
  let failNext;
  proxy = createProxyServer({
    getRoutes: () => routes, proxyPort: 443, tlds, strict: true, loopbackOnly: true,
    tls: {
      ...issuer.tlsOptions,
      SNICallback(name, callback) {
        attempts.set(name, (attempts.get(name) ?? 0) + 1);
        if (name === failNext) {
          failNext = undefined;
          callback(new Error("Fixture certificate selection failure"));
          return;
        }
        issuer.sniCallback(name, (error, context) => {
          if (error) issuerErrors.set(name, error.message);
          callback(error, context);
        });
      },
    },
  });
  const port = await listen(proxy);
  const expected = { status: 200, body };
  assert.deepEqual(await request(port, first, ca), expected);
  assert.deepEqual(await request(port, first, ca), expected);
  assert.ok(attempts.has(first));
  assert.equal(connectionCount, 1, "two TLS clients reused the backend socket");

  routes.push({ hostname: second, port: backendPort });
  failNext = second;
  await assert.rejects(request(port, second, ca));
  assert.ok(attempts.has(second), "the newly registered name reached certificate selection");
  assert.deepEqual(await request(port, first, ca), expected);
  assert.deepEqual(await request(port, second, ca), expected);
  assert.ok(attempts.get(second) >= 2, "the failed name retried on its next handshake");

  const missing = "missing.app.localhost";
  assert.equal((await request(port, missing, ca)).status, 404);
  assert.ok(attempts.has(missing), "an unregistered name completed a verified handshake");
  const outside = "outside.invalid";
  await assert.rejects(request(port, outside, ca));
  assert.match(issuerErrors.get(outside) ?? "", /not under a configured TLD/);
  assert.deepEqual(await request(port, first, ca), expected);

  await new Promise((resolve) => proxy.close(resolve));
  const deadline = Date.now() + 2000;
  while (sockets.size > 0 && Date.now() < deadline) await wait(10);
  assert.equal(sockets.size, 0, "closing the proxy closed the pooled backend socket");
  console.log("Portless 0.19.0 / Bun " + runtime + " passed registered names, issuer failure isolation and retry, verified 404, TLD rejection, backend reuse and cleanup");
} finally {
  if (proxy?.listening) await new Promise((resolve) => proxy.close(resolve));
  backend.closeAllConnections();
  if (backend.listening) await new Promise((resolve) => backend.close(resolve));
  assert.equal(dirname(resolve(state)), resolve(tmpdir()));
  assert.match(basename(state), /^portless-0-19-0-[A-Za-z0-9]+$/);
  rmSync(state, { recursive: true, force: true });
}
