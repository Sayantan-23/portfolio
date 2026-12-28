import test from "node:test";
import assert from "node:assert/strict";
import { handleNote, type Note, type NoteGuards } from "../lib/contact";

const form = (fields: Record<string, string>) => {
  const data = new FormData();
  for (const [k, v] of Object.entries(fields)) data.set(k, v);
  return data;
};
const good = { name: " Ada ", email: " ada@example.com ", message: "Hello there." };

const pass: NoteGuards = { human: async () => true, allow: async () => true };

test("a valid note is trimmed and sent", async () => {
  const sent: Note[] = [];
  const state = await handleNote(form(good), pass, async (note) => (sent.push(note), true));
  assert.deepEqual(state, { status: "sent" });
  assert.deepEqual(sent, [{ name: "Ada", email: "ada@example.com", message: "Hello there." }]);
});

test("invalid input is not sent and keeps what was typed", async () => {
  let calls = 0;
  const input = { name: "", email: "not-an-email", message: "x".repeat(5001) };
  const state = await handleNote(form(input), pass, async () => (calls++, true));
  assert.equal(state.status, "invalid");
  assert.deepEqual(Object.keys(state.errors ?? {}).sort(), ["email", "message", "name"]);
  assert.deepEqual(state.values, input);
  assert.equal(calls, 0);
});

test("extra fields filled in by browser autofill do not stop a note", async () => {
  let calls = 0;
  const state = await handleNote(form({ ...good, company: "Weloin" }), pass, async () => (calls++, true));
  assert.deepEqual(state, { status: "sent" });
  assert.equal(calls, 1);
});

test("a failed send keeps the note for the visitor", async () => {
  const state = await handleNote(form(good), pass, async () => false);
  assert.equal(state.status, "failed");
  assert.equal(state.values?.message, good.message);
});

test("the Turnstile token is checked and a failed check sends nothing", async () => {
  let token = "";
  let calls = 0;
  const guards = { human: async (t: string) => ((token = t), false), allow: async () => true };
  const state = await handleNote(form({ ...good, "cf-turnstile-response": "tok" }), guards, async () => (calls++, true));
  assert.equal(token, "tok");
  assert.equal(state.status, "unverified");
  assert.equal(state.values?.message, good.message);
  assert.equal(calls, 0);
});

test("a rate-limited note is kept and not sent", async () => {
  let calls = 0;
  const state = await handleNote(form(good), { ...pass, allow: async () => false }, async () => (calls++, true));
  assert.equal(state.status, "limited");
  assert.equal(state.values?.name, good.name);
  assert.equal(calls, 0);
});
