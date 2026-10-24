import { createElement, type ComponentType } from "react";
import { render as renderEmail } from "@react-email/render";
import { VerificationCode } from "./templates/verification-code.js";

// The catalog of templates. Consumers import the component they need and
// render at request time (ADR 0015 layers 1 and 6); the mailer never renders.
export const templates = {
  "verification-code": VerificationCode,
};
export type TemplateName = keyof typeof templates;

// Keeps createElement and @react-email/render out of every consumer.
export const render = <P extends object>(
  Component: ComponentType<P>,
  props: P,
): Promise<string> => renderEmail(createElement(Component, props));
