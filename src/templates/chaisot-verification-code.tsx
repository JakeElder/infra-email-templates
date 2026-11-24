import {
  Body,
  Container,
  Heading,
  Hr,
  Html,
  Img,
  Section,
} from "@react-email/components";
import type { ComponentType } from "react";
import { defaultLocale, getChaisotMessages } from "../messages/index.js";

type TemplateComponent<P> = ComponentType<P> & { PreviewProps?: P };

const fontFamily =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, Sarabun, sans-serif";
const Logo = () => (
  <Img
    src="https://infra.chaisot.com/static/chaisot/email-symbol.png"
    width={34}
    height={32}
    alt="Chaisot"
    style={{ display: "block", border: 0, margin: "0 auto" }}
  />
);

const Signature = () => (
  <Img
    src="https://infra.chaisot.com/static/chaisot/email-signature.png"
    height={16}
    width={47.2}
    alt="Chaisot"
    style={{ display: "block", border: 0, margin: "0 auto" }}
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
        "width:18px",
        "height:26px",
        `margin-right:${index < code.length - 1 ? "2px" : "0"}`,
        "padding:4px 0",
        "background:#eff0f1",
        "border-radius:2px",
        "color:#393c41",
        `font-family:${fontFamily}`,
        "font-size:12px",
        "line-height:18px",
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
  locale?: string;
}> = ({ code, locale = defaultLocale }) => {
  const copy = getChaisotMessages(locale);
  // "mars" is not a valid BCP 47 primary subtag; "x-mars" keeps lang valid.
  return (
    <Html lang={locale === "mars" ? "x-mars" : locale}>
      <Body
        style={{
          margin: 0,
          background: "#ffffff",
          color: "#393c41",
          fontFamily,
          fontSize: 13,
          fontWeight: 400,
          textAlign: "center",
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
              fontWeight: 200,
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
              margin: "0 auto",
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
                <td>
                  <Hr
                    style={{
                      borderColor: "#d3d5d8",
                      borderTopWidth: 1,
                      margin: "24px 0 20px",
                    }}
                  />
                  <Signature />
                </td>
              </tr>
            </tbody>
          </table>
        </Container>
      </Body>
    </Html>
  );
};

ChaisotVerificationCode.PreviewProps = { code: "123456", locale: "en" };

export default ChaisotVerificationCode;
