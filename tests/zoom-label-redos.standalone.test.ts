// The zoom-label pattern once nested a digit run inside a repeated group, so a picture button reading
// "000…0x" took exponential time and hung the extraction of a page whose text the source does not control
// (CodeQL js/redos, 2026-12-09). Kept apart from article-components so the upstream-held test file stays untouched.
import assert from "node:assert/strict";
import { test } from "node:test";
import { readable } from "@aihot/backend/content/extract";

const prose = "The article explains how to maintain software, with practical examples and measurements. ".repeat(6);
const page = (content: string) => `<html><head><title>Maintenance</title></head><body><article><h1>Maintenance</h1><p>${prose}</p>${content}<p>${prose}</p></article></body></html>`;

test("a picture button whose label is a long run of digits is judged in linear time", () => {
  const hostile = `<figure><button type="button"><img src="https://cdn.publisher.example/hostile.png" alt="A chart">${"0".repeat(40)}x</button></figure>`;
  const started = performance.now();
  const body = readable(page(hostile), "https://publisher.example/article", { preserve: [] });
  assert.ok(body);
  assert.ok(performance.now() - started < 2000, "label check must not backtrack exponentially");
});

test("a picture button labelled only with zoom words and digits still unwraps to its picture", () => {
  const zoom = '<figure><button type="button"><img src="https://cdn.publisher.example/zoomable.png" alt="A chart"><span>Zoom in 12 3</span></button></figure>';
  const body = readable(page(zoom), "https://publisher.example/article", { preserve: [] });
  assert.ok(body);
  assert.match(body.html, /zoomable\.png/);
  assert.doesNotMatch(body.text, /Zoom/);
});
