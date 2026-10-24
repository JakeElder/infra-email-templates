import { Heading, Html, Text } from "@react-email/components";
import type { ComponentType } from "react";

// The preview server discovers templates by default export and seeds the
// preview form from PreviewProps hung on the component.
type TemplateComponent<P> = ComponentType<P> & { PreviewProps?: P };

// System stack, no web font: Gmail/Outlook-Windows ignore web fonts anyway,
// so this is what most recipients see by construction.
const fontFamily =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

export const VerificationCode: TemplateComponent<{ code: string }> = ({
  code,
}) => {
  return (
    <Html>
      <Heading style={{ fontFamily }}>Your 2pm verification code</Heading>
      <Text style={{ fontFamily, fontSize: 32, letterSpacing: 4 }}>{code}</Text>
      <Text style={{ fontFamily }}>
        Expires in 10 minutes. Never requested it? Ignore this.
      </Text>
    </Html>
  );
};

VerificationCode.PreviewProps = { code: "123456" };

export default VerificationCode;
