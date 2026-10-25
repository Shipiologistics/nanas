import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const login = readFileSync(new URL("../app/admin/login/AdminLogin.tsx", import.meta.url), "utf8");
const page = readFileSync(new URL("../app/admin/login/page.tsx", import.meta.url), "utf8");
const access = readFileSync(new URL("../app/app/PortalAccess.tsx", import.meta.url), "utf8");

test("admin login verifies active role and account status before opening the panel", () => {
  assert.match(login, /eq\("role", "admin"\)/);
  assert.match(login, /activeAdministratorAccount\(profile\.data\)/);
  assert.match(login, /router\.replace\(nextPath\)/);
  assert.match(login, /not authorized for the Nanas admin panel/);
});

test("admin login accepts only safe admin workspace return paths", () => {
  assert.match(page, /safeWorkspacePath\(query\.next\)/);
  assert.match(page, /startsWith\("\/app\/admin\/"\)/);
  assert.match(page, /"\/app\/admin\/overview"/);
});

test("admin access gate links to the dedicated admin login", () => {
  assert.match(access, /role === "admin" \? `\/admin\/login\?next=/);
});
