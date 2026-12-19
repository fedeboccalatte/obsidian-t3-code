const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const code = fs.readFileSync("src/connection.js", "utf8");
const { agentRows, agentState, agentMessages, jf } = Function(
  code.slice(code.indexOf("function agentRows"), code.indexOf("var Gr =")) +
    ";return {agentRows,agentState,agentMessages,jf}",
)();
const thread = { id: "parent" };
const task = {
  id: "task",
  threadId: "parent",
  childThreadId: "child",
  status: "running",
  title: "Count",
};
const projection = { thread, subagents: [task] };
test("agent rows deduplicate shell and projection and exclude unrelated children", () => {
  const child = { id: "child", parentThreadId: thread.id };
  const rows = agentRows(
    thread.id,
    [
      child,
      { ...child, id: "side", lineage: { sideChat: true } },
      { id: "sibling", parentThreadId: "other" },
    ],
    projection,
  );
  assert.equal(rows.length, 1);
  assert.equal(agentState(rows[0]), "running");
  assert.deepEqual(agentRows("other", [], projection), []);
});
test("status events persist after idle shell removal", () => {
  const update = (payload) => ({
    kind: "event",
    event: { type: "subagent.updated", payload },
  });
  const next = jf(projection, update({ ...task, status: "completed" }));
  assert.equal(next.subagents.length, 1);
  assert.equal(agentState(agentRows(thread.id, [], next)[0]), "completed");
  assert.equal(jf(next, update({ ...task, threadId: "other" })), next);
  assert.equal(task.status, "running");
});
test("native tasks without a local child use the available summary", () => {
  const native = {
    ...task,
    childThreadId: null,
    parked: true,
    status: "idle",
    prompt: "Question",
    result: "Answer",
  };
  const [row] = agentRows(thread.id, [], { thread, subagents: [native] });
  assert.ok(row.transcriptOnly);
  assert.equal(agentState(row), "waiting");
  assert.deepEqual(
    agentMessages(native).map((x) => x.text),
    ["Question", "Answer"],
  );
  assert.equal(agentState({ lastError: "failed" }), "error");
});
test("controls follow the app language", () => {
  const source = fs.readFileSync("src/desktop.js", "utf8");
  const label = Function(
    "nt",
    source.slice(0, source.indexOf("function Hf")) + ";return t3Label",
  );
  for (const lang of ["en", "it", "it-IT", "fr"])
    assert.equal(
      label({ getLanguage: () => lang })("Open", "Apri"),
      lang.startsWith("it") ? "Apri" : "Open",
    );
});
