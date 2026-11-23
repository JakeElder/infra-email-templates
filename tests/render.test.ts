import { describe, expect, test } from "bun:test";
import { VerificationCode } from "../src/templates/verification-code";
import { ChaisotVerificationCode } from "../src/templates/chaisot-verification-code";
import { getSubject, render } from "../src";

describe("verification-code template", () => {
  test("defaults to English", async () => {
    const html = await render(VerificationCode, { code: "123456" });
    expect(html).toContain('lang="en"');
    expect(html).toContain("verify your email");
    expect(html).toContain("123456");
    expect(html).toContain(
      "Expires in 10 minutes. Never requested it? Ignore this.",
    );
    expect(html).toContain('src="https://infra.2pm.io/static/logo.png"');
    expect(html).toContain('alt="2pm"');
    expect(html).toContain('width="51"');
    expect(html).toContain('height="16"');
    expect(html).not.toContain("<style");
    expect(html).not.toContain("<svg");
    expect(html).toContain('aria-label="Verification code 123456"');
    expect(html).toContain(">1</span><!-- --><span");
    expect(html).toContain("border:1px solid #d3d5d8");
    expect(html).not.toContain("border-bottom:1px solid #d6d7da");
    expect(getSubject("verification-code")).toBe("Verify Your Email");
  });

  test("renders the Thai subject and body", async () => {
    const html = await render(VerificationCode, {
      code: "123456",
      locale: "th",
    });
    expect(html).toContain('lang="th"');
    expect(html).toContain("ยืนยันอีเมลของคุณ");
    expect(html).toContain("123456");
    expect(html).toContain(
      "รหัสจะหมดอายุใน 10 นาที หากคุณไม่ได้ขอรหัสนี้ โปรดเพิกเฉยต่ออีเมลนี้",
    );
    expect(getSubject("verification-code", "th")).toBe("ยืนยันอีเมลของคุณ");
  });
});

describe("chaisot-verification-code template", () => {
  test("renders the Chaisot symbols and counter-styled digits", async () => {
    const html = await render(ChaisotVerificationCode, { code: "123456" });
    expect(html).toContain("verify your email");
    expect(html).toContain(">1</span><!-- --><span");
    expect(html).toContain(">6</span>");
    expect(html).toContain(
      'src="https://infra.chaisot.com/static/chaisot/email-symbol.png"',
    );
    expect(html).toContain(
      'src="https://infra.chaisot.com/static/chaisot/email-signature.png"',
    );
    expect(html).toContain('alt="Chaisot"');
    expect(html).not.toContain("Expires in 10 minutes");
    expect(html).not.toContain("<style");
    expect(html).not.toContain("<svg");
  });
});
