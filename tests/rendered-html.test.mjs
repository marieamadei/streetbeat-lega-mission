import assert from "node:assert/strict";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("renders the Lega del Filo d’Oro presentation", async () => {
  const response = await render("/");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Mission &amp; Care Intelligence/);
  assert.match(html, /La missione non si misura soltanto/);
  assert.match(html, /Lega del Filo d.Oro/);
  assert.match(html, /1\.405/);
  assert.match(html, /Jarvis/);
  assert.doesNotMatch(html, /Your site is taking shape|SkeletonPreview/);
});

test("renders the interactive mission control demo", async () => {
  const response = await render("/demo");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Quattro decisioni meritano attenzione oggi/);
  assert.match(html, /592 persone attendono un trattamento intensivo/);
  assert.match(html, /Fundraising &amp; sostenibilità/);
  assert.match(html, /Chiedi a Jarvis/);
  assert.match(html, /DEMO · DATI AGGREGATI/);
});
