const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const repoRoot = path.resolve(__dirname, "..");

function read(relativePath) {
  return fs.readFileSync(path.join(repoRoot, relativePath), "utf8");
}

test("creates proposed src architecture folders and entrypoint", () => {
  const expectedPaths = [
    "src/core",
    "src/storage",
    "src/adapters",
    "src/compaction",
    "src/precedents",
    "src/ui",
    "src/extension.ts",
  ];

  for (const expectedPath of expectedPaths) {
    const absolute = path.join(repoRoot, expectedPath);
    assert.equal(
      fs.existsSync(absolute),
      true,
      `Expected ${expectedPath} to exist`,
    );
  }
});

test("sqlite migration contains required table groups", () => {
  const sql = read("src/storage/migrations/001_initial_core.sql");
  const requiredTables = [
    "conversations",
    "messages",
    "project_memories",
    "decisions",
    "tasks",
    "task_steps",
    "change_log",
    "precedent_links",
    "context_packets",
    "metrics_snapshots",
  ];

  for (const table of requiredTables) {
    assert.match(sql, new RegExp(`CREATE TABLE IF NOT EXISTS ${table}`));
  }

  assert.match(sql, /idx_messages_workspaceId/);
});

test("core services include budgeting, compaction and consistency", () => {
  const contextBuilder = read("src/core/contextPacketBuilder.ts");
  const compaction = read("src/compaction/compactionEngine.ts");
  const consistency = read("src/precedents/consistencyHintService.ts");

  assert.match(contextBuilder, /budget/i);
  assert.match(compaction, /offloadToolOutput/);
  assert.match(consistency, /fingerprint/);
});
