import { Body, Html } from "@react-email/components";
import type { ComponentType } from "react";
import { defaultLocale, type Locale } from "../messages/index.js";

type TemplateComponent<P> = ComponentType<P> & { PreviewProps?: P };

const monoFontFamily =
  "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace";

const OtpCode = ({ code }: { code: string }) => {
  if (!/^\d+$/.test(code)) {
    throw new Error("Verification code must contain digits only");
  }

  const digits = code
    .split("")
    .map((digit, index) => {
      const style = [
        "display:inline-block",
        "box-sizing:border-box",
        "width:30px",
        "height:36px",
        `margin-right:${index < code.length - 1 ? "6px" : "0"}`,
        "padding:0",
        "background:#ffffff",
        "border:1px solid #d3d5d8",
        "border-color:#d3d5d8",
        "border-radius:4px",
        "color:#393c41",
        `font-family:${monoFontFamily}`,
        "font-size:16px",
        "line-height:34px",
        "text-align:center",
        "vertical-align:middle",
      ].join(";");
      return `<span style="${style}">${digit}</span>`;
    })
    .join("<!-- -->");

  return (
    <div
      aria-label={`Verification code ${code}`}
      style={{ fontSize: 0, lineHeight: 0, whiteSpace: "nowrap" }}
      dangerouslySetInnerHTML={{ __html: digits }}
    />
  );
};

export const ChaisotVerificationCode: TemplateComponent<{
  code: string;
  locale?: Locale;
}> = ({ code, locale = defaultLocale }) => (
  <Html lang={locale}>
    <Body style={{ margin: 0, background: "#ffffff" }}>
      <OtpCode code={code} />
    </Body>
  </Html>
);

ChaisotVerificationCode.PreviewProps = { code: "123456", locale: "en" };

export default ChaisotVerificationCode;
