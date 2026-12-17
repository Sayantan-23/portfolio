import test from "node:test";
import assert from "node:assert/strict";
import { handleNote, type Note } from "../lib/contact";

const form = (fields: Record<string, string>) => {
  const data = new FormData();
  for (const [k, v] of Object.entries(fields)) data.set(k, v);
  return data;
};
const good = { name: " Ada ", email: " ada@example.com ", message: "Hello there." };

test("a valid note is trimmed and sent", async () => {
  const sent: Note[] = [];
  const state = await handleNote(form(good), "ip-ok", async (note) => (sent.push(note), true));
  assert.deepEqual(state, { status: "sent" });
  assert.deepEqual(sent, [{ name: "Ada", email: "ada@example.com", message: "Hello there." }]);
});

test("invalid input is not sent and keeps what was typed", async () => {
  let calls = 0;
  const input = { name: "", email: "not-an-email", message: "x".repeat(5001) };
  const state = await handleNote(form(input), "ip-bad", async () => (calls++, true));
  assert.equal(state.status, "invalid");
  assert.deepEqual(Object.keys(state.errors ?? {}).sort(), ["email", "message", "name"]);
  assert.deepEqual(state.values, input);
  assert.equal(calls, 0);
});

test("a filled honeypot looks sent but sends nothing", async () => {
  let calls = 0;
  const state = await handleNote(form({ ...good, company: "Spam Inc" }), "ip-bot", async () => (calls++, true));
  assert.deepEqual(state, { status: "sent" });
  assert.equal(calls, 0);
});

test("a failed send keeps the note for the visitor", async () => {
  const state = await handleNote(form(good), "ip-fail", async () => false);
  assert.equal(state.status, "failed");
  assert.equal(state.values?.message, good.message);
});

test("each address may send five notes in ten minutes", async () => {
  const send = async () => true;
  const at = 1_000_000;
  for (let n = 0; n < 5; n++) assert.equal((await handleNote(form(good), "ip-busy", send, at)).status, "sent");
  const limited = await handleNote(form(good), "ip-busy", send, at + 1000);
  assert.equal(limited.status, "limited");
  assert.equal(limited.values?.name, good.name);
  assert.equal((await handleNote(form(good), "ip-other", send, at + 1000)).status, "sent");
  assert.equal((await handleNote(form(good), "ip-busy", send, at + 10 * 60 * 1000)).status, "sent");
});
