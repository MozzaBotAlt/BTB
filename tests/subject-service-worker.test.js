const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

function worker() {
  const handlers = {};
  const entries = new Map();
  const cache = {
    async addAll(urls) { urls.forEach((url) => entries.set(new URL(url, "https://lab.test").href, new Response(url))); },
    async put(request, response) { entries.set(typeof request === "string" ? request : request.url, response); },
    async match(request) { return entries.get(new URL(typeof request === "string" ? request : request.url, "https://lab.test").href); }
  };
  let online = true;
  const context = {
    URL, Response, console,
    self: {
      location: { origin: "https://lab.test" },
      addEventListener(type, handler) { handlers[type] = handler; },
      skipWaiting: async () => {},
      clients: { claim: async () => {} }
    },
    caches: { open: async () => cache, keys: async () => [], delete: async () => {} },
    fetch: async (request) => {
      if (!online) throw new Error("offline");
      const response = new Response(`network: ${typeof request === "string" ? request : request.url}`);
      Object.defineProperty(response, "type", { value: "basic" });
      return response;
    }
  };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, "..", "phy", "service-worker.js"), "utf8"), context);
  return {
    handlers,
    entries,
    offline() { online = false; },
    async dispatch(type, data) {
      const waits = [];
      let response;
      handlers[type]({ ...data, waitUntil(promise) { waits.push(promise); }, respondWith(promise) { response = promise; } });
      if (response) response = await response;
      await Promise.all(waits);
      return response;
    }
  };
}

test("first visit and local assets are available offline", async () => {
  const sw = worker();
  await sw.dispatch("install");
  await sw.dispatch("message", { data: { type: "CACHE_VISIT", urls: [
    "https://lab.test/c4/index.html", "https://lab.test/c4/app.js", "https://other.test/library.js"
  ] } });
  assert.equal(sw.entries.has("https://other.test/library.js"), false);
  sw.offline();
  const request = { method: "GET", url: "https://lab.test/c4/index.html", mode: "navigate" };
  assert.match(await (await sw.dispatch("fetch", { request })).text(), /network: https:\/\/lab.test\/c4\/index.html/);
  request.url = "https://lab.test/not-visited";
  assert.equal(await (await sw.dispatch("fetch", { request })).text(), "/offline.html");
});
