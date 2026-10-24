import { describe, expect, test } from "bun:test";
import { VerificationCode } from "../src/templates/verification-code";
import { render } from "../src";

describe("verification-code template", () => {
  test("renders the code", async () => {
    const html = await render(VerificationCode, { code: "123456" });
    expect(html).toContain("123456");
  });
});
