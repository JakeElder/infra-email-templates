import {
  Body,
  Container,
  Heading,
  Html,
  Img,
  Section,
  Text,
} from "@react-email/components";
import type { ComponentType } from "react";
import { defaultLocale, type Locale, messages } from "../messages/index.js";

// The preview server discovers templates by default export and seeds the
// preview form from PreviewProps hung on the component.
type TemplateComponent<P> = ComponentType<P> & { PreviewProps?: P };

// System stack, no web font: Gmail/Outlook-Windows ignore web fonts anyway,
// so this is what most recipients see by construction.
const fontFamily =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, Sarabun, sans-serif";
const monoFontFamily =
  "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace";

const Logo = () => (
  <Img
    src="https://infra.2pm.io/static/logo.png"
    width={51}
    height={16}
    alt="2pm"
    style={{ display: "block", border: 0 }}
  />
);

const OtpCode = ({ code }: { code: string }) => (
  <div
    aria-label={`Verification code ${code}`}
    style={{ fontSize: 0, lineHeight: 0, whiteSpace: "nowrap" }}
  >
    {code.split("").map((digit, index) => (
      <span
        key={index}
        style={{
          display: "inline-block",
          boxSizing: "border-box",
          width: 30,
          height: 36,
          marginRight: index < code.length - 1 ? 6 : 0,
          padding: 0,
          background: "#ffffff",
          border: "1px solid #d3d5d8",
          borderColor: "#d3d5d8",
          borderRadius: 4,
          color: "#393c41",
          fontFamily: monoFontFamily,
          fontSize: 16,
          lineHeight: "34px",
          textAlign: "center",
          verticalAlign: "middle",
        }}
      >
        {digit}
      </span>
    ))}
  </div>
);

export const VerificationCode: TemplateComponent<{
  code: string;
  locale?: Locale;
}> = ({ code, locale = defaultLocale }) => {
  const copy = messages[locale]["verification-code"];
  return (
    <Html lang={locale}>
      <Body
        style={{
          margin: 0,
          background: "#ffffff",
          color: "#393c41",
          fontFamily,
          fontSize: 13,
          fontWeight: 400,
        }}
      >
        <Section style={{ width: "100%", borderBottom: "1px solid #d6d7da" }}>
          <Container
            className="email-header"
            style={{
              boxSizing: "border-box",
              width: "100%",
              maxWidth: 1180,
              margin: "0 auto",
              padding: "24px 40px",
            }}
          >
            <Logo />
          </Container>
        </Section>
        <Container
          className="email-content"
          style={{
            boxSizing: "border-box",
            width: "100%",
            maxWidth: 1180,
            margin: "0 auto",
            padding: "32px 40px 40px",
          }}
        >
          <Heading
            as="h1"
            style={{
              margin: 0,
              color: "#52555c",
              fontFamily,
              fontSize: 24,
              fontWeight: 600,
              letterSpacing: "-0.04em",
              lineHeight: 1.1,
            }}
          >
            {copy.heading}
          </Heading>
          <table
            role="presentation"
            cellPadding={0}
            cellSpacing={0}
            style={{ borderCollapse: "collapse" }}
          >
            <tbody>
              <tr>
                <td style={{ paddingTop: 24 }}>
                  <OtpCode code={code} />
                </td>
              </tr>
              <tr>
                <td style={{ paddingTop: 24 }}>
                  <Text
                    style={{
                      margin: 0,
                      color: "#52555c",
                      fontFamily,
                      fontSize: 14,
                      lineHeight: 1.6,
                    }}
                  >
                    {copy.expiry}
                  </Text>
                </td>
              </tr>
            </tbody>
          </table>
        </Container>
      </Body>
    </Html>
  );
};

VerificationCode.PreviewProps = { code: "123456", locale: "en" };

export default VerificationCode;
