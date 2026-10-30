import { describe, expect, test } from "bun:test";
import { VerificationCode } from "../src/templates/verification-code";
import { getSubject, render } from "../src";

describe("verification-code template", () => {
  test("defaults to English", async () => {
    const html = await render(VerificationCode, { code: "123456" });
    expect(html).toContain('lang="en"');
    expect(html).toContain("Your 2pm verification code");
    expect(html).toContain("123456");
    expect(html).toContain(
      "Expires in 10 minutes. Never requested it? Ignore this.",
    );
    expect(getSubject("verification-code")).toBe("Your 2pm verification code");
  });

  test("renders the Thai subject and body", async () => {
    const html = await render(VerificationCode, {
      code: "123456",
      locale: "th",
    });
    expect(html).toContain('lang="th"');
    expect(html).toContain("รหัสยืนยัน 2pm ของคุณ");
    expect(html).toContain("123456");
    expect(html).toContain(
      "รหัสจะหมดอายุใน 10 นาที หากคุณไม่ได้ขอรหัสนี้ โปรดเพิกเฉยต่ออีเมลนี้",
    );
    expect(getSubject("verification-code", "th")).toBe("รหัสยืนยัน 2pm ของคุณ");
  });
});
