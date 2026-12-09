import { assertEquals } from "https://deno.land/std@0.224.0/assert/mod.ts";
import { createOpaqueLinkId, validateDestination } from "./link-policy.ts";

Deno.test("requires HTTPS by default", () => {
  assertEquals(validateDestination("http://example.com").ok, false);
  assertEquals(validateDestination("https://example.com").ok, true);
});

Deno.test("rejects unsafe URL forms", () => {
  assertEquals(validateDestination("javascript:alert(1)").ok, false);
  assertEquals(validateDestination("https://user:pass@example.com").ok, false);
  assertEquals(validateDestination("https://localhost").ok, false);
  assertEquals(validateDestination("https://127.0.0.1").ok, false);
});

Deno.test("opaque identifier helper requires at least 128 bits", () => {
  let threw = false;
  try { createOpaqueLinkId(new Uint8Array(8)); } catch { threw = true; }
  assertEquals(threw, true);
  assertEquals(createOpaqueLinkId(new Uint8Array(16)).length, 32);
});
