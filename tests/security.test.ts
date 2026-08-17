import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

describe("Security & Privacy Architecture Verification", () => {
  const schemaPath = resolve(process.cwd(), "database_schema.sql");
  const schemaSql = readFileSync(schemaPath, "utf-8");

  it("enforces Row Level Security (RLS) on both profiles and tasks tables", () => {
    assert.match(schemaSql, /alter\s+table\s+public\.profiles\s+enable\s+row\s+level\s+security;/i);
    assert.match(schemaSql, /alter\s+table\s+public\.tasks\s+enable\s+row\s+level\s+security;/i);
  });

  it("prevents admin data leakage: tasks policies MUST strictly check auth.uid() = user_id with NO role override", () => {
    // SELECT policy for tasks
    assert.match(
      schemaSql,
      /create\s+policy\s+"Users can view ONLY their own tasks"\s+on\s+public\.tasks\s+for\s+select\s+using\s*\(\s*auth\.uid\(\)\s*=\s*user_id\s*\);/i
    );

    // INSERT policy for tasks
    assert.match(
      schemaSql,
      /create\s+policy\s+"Users can insert their own tasks"\s+on\s+public\.tasks\s+for\s+insert\s+with\s+check\s*\(\s*auth\.uid\(\)\s*=\s*user_id\s*\);/i
    );

    // UPDATE policy for tasks
    assert.match(
      schemaSql,
      /create\s+policy\s+"Users can update ONLY their own tasks"\s+on\s+public\.tasks\s+for\s+update\s+using\s*\(\s*auth\.uid\(\)\s*=\s*user_id\s*\);/i
    );

    // DELETE policy for tasks
    assert.match(
      schemaSql,
      /create\s+policy\s+"Users can delete ONLY their own tasks"\s+on\s+public\.tasks\s+for\s+delete\s+using\s*\(\s*auth\.uid\(\)\s*=\s*user_id\s*\);/i
    );
  });

  it("prevents infinite RLS recursion by using security definer is_admin() helper", () => {
    assert.match(schemaSql, /create\s+or\s+replace\s+function\s+public\.is_admin\(\)/i);
    assert.match(schemaSql, /security\s+definer/i);
    assert.match(schemaSql, /set\s+search_path\s*=\s*public/i);
  });

  it("restricts dangerous search_path in triggers and security definer functions", () => {
    assert.match(schemaSql, /function\s+public\.handle_new_user\(\)[\s\S]*set\s+search_path\s*=\s*public/i);
  });

  it("properly associates user_id with cascade delete to prevent orphaned data", () => {
    assert.match(schemaSql, /user_id\s+uuid\s+references\s+auth\.users\s+on\s+delete\s+cascade/i);
  });
});
