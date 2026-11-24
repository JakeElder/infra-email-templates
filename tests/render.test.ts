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

  test("resolves a variant tag to its exact catalog entry", async () => {
    const html = await render(ChaisotVerificationCode, {
      code: "123456",
      locale: "es-AR",
    });
    expect(html).toContain('lang="es-AR"');
    expect(html).toContain("verificá tu email");
    expect(getSubject("chaisot-verification-code", "es-AR")).toBe(
      "Verificá tu email",
    );
  });

  test("falls back to the base language for unknown variants", async () => {
    const html = await render(ChaisotVerificationCode, {
      code: "123456",
      locale: "pt-BR",
    });
    expect(html).toContain('lang="pt-BR"');
    expect(html).toContain("verifique seu e-mail");
    expect(getSubject("chaisot-verification-code", "pt-BR")).toBe(
      "Verifique seu e-mail",
    );
  });

  test("falls back to English for languages without catalog entries", async () => {
    const html = await render(ChaisotVerificationCode, {
      code: "123456",
      locale: "zu-ZA",
    });
    expect(html).toContain('lang="zu-ZA"');
    expect(html).toContain("verify your email");
    expect(getSubject("chaisot-verification-code", "zu-ZA")).toBe(
      "Verify Your Email",
    );
  });

  test("resolves the Arabic base tag to Arabic content", async () => {
    const html = await render(ChaisotVerificationCode, {
      code: "123456",
      locale: "ar",
    });
    expect(html).toContain('lang="ar"');
    expect(html).toContain("تحقق من بريدك الإلكتروني");
    expect(getSubject("chaisot-verification-code", "ar")).toBe(
      "تحقق من بريدك الإلكتروني",
    );
  });

  test("renders the Martian locale with a private-use lang tag", async () => {
    const html = await render(ChaisotVerificationCode, {
      code: "123456",
      locale: "mars",
    });
    expect(html).toContain('lang="x-mars"');
    expect(html).toContain("verify your earth contact address");
    expect(getSubject("chaisot-verification-code", "mars")).toBe(
      "Verify Your Earth Contact Address",
    );
  });
});
