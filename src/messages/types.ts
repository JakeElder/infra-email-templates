export type Messages = {
  "chaisot-verification-code": {
    subject: string;
  };
  "verification-code": {
    subject: string;
    heading: string;
    expiry: string;
  };
};
