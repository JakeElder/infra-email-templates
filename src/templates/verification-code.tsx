import {
  Body,
  Container,
  Heading,
  Hr,
  Html,
  Img,
  Section,
  Text,
} from "@react-email/components";
import type { ComponentType } from "react";
import { defaultLocale, getMessages } from "../messages/index.js";

// The preview server discovers templates by default export and seeds the
// preview form from PreviewProps hung on the component.
type TemplateComponent<P> = ComponentType<P> & { PreviewProps?: P };

// System stack, no web font: Gmail/Outlook-Windows ignore web fonts anyway,
// so this is what most recipients see by construction.
const fontFamily =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, Sarabun, sans-serif";
const Logo = () => (
  <Img
    src="https://infra.2pm.io/static/logo.png"
    width={51}
    height={16}
    alt="2pm"
    style={{ display: "block", border: 0 }}
  />
);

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
        `margin-right:${index < code.length - 1 ? "2px" : "0"}`,
        "padding:4px 0",
        "background:#eff0f1",
        "border-radius:2px",
        "color:#393c41",
        `font-family:${fontFamily}`,
        "font-size:16px",
        "line-height:28px",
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

export const VerificationCode: TemplateComponent<{
  code: string;
  locale?: string;
}> = ({ code, locale = defaultLocale }) => {
  const copy = getMessages(locale)["verification-code"];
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
          textAlign: "left",
        }}
      >
        <Section style={{ width: "100%" }}>
          <Container
            className="email-header"
            style={{
              boxSizing: "border-box",
              width: "100%",
              maxWidth: 1180,
              margin: "0 auto",
              padding: "24px 40px 0",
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
            padding: "0 40px 40px",
          }}
        >
          <Hr
            style={{
              borderColor: "#d3d5d8",
              borderTopWidth: 1,
              margin: "20px 0",
            }}
          />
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
            style={{
              borderCollapse: "collapse",
              margin: 0,
              width: "100%",
            }}
          >
            <tbody>
              <tr>
                <td style={{ paddingTop: 12 }}>
                  <OtpCode code={code} />
                </td>
              </tr>
              <tr>
                <td style={{ paddingTop: 12 }}>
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
