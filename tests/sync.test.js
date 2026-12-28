const {readFileSync} = require("node:fs");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const load = name => readFileSync(require.resolve("../"+name), "utf8");
const context = {
  localStorage: {getItem: () => null},
  window: {addEventListener() {}},
  document: {getElementById: () => ({})},
  confirm: () => true, alert() {}
};
const run = source => vm.runInNewContext(source, context);
run(load("data.js") + "\n" + load("app.js").replace("\ninit();", ""));
assert.equal(run("getTotalCheckpoints()"),231);
run('replaceProgress = next => state = next; state.notes.bigo = "local"; state.checked.bigo = [0]');
run('mergeChecks({checked:{bigo:[0,1]},notes:{bigo:"other"}})');
assert.equal(run("state.notes.bigo"),"local");
assert.equal(run("state.checked.bigo.join()"),"0,1");
assert.throws(()=>run("mergeChecks({checked:{bigo:[-1]},notes:{}})"));

// The first merge after a calendar-week rollover counts toward the new week.
run('state.weekStart = "2020-01-01"; state.weekCheckedStart = 0; state.checked = {bigo:[0]}');
run('mergeChecks({checked:{bigo:[0,1]},notes:{}})');
assert.equal(run('state.weekStart'),run('getWeekStart()'));
assert.equal(run('state.weekCheckedStart'),1);
assert.equal(run('getTotalCompletedCheckpoints() - state.weekCheckedStart'),1);
