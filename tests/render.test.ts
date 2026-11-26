import { describe, expect, test } from "bun:test";
import { VerificationCode } from "../src/templates/verification-code";
import { ChaisotVerificationCode } from "../src/templates/chaisot-verification-code";
import { getSubject, locales, render, type Locale } from "../src";

type Copy = { subject: string; heading: string; expiry: string };

const copyByLocale: Record<Locale, Copy> = {
  en: {
    subject: "Verify Your Email",
    heading: "verify your email",
    expiry: "expires in 10 minutes. never requested it? ignore this",
  },
  th: {
    subject: "ยืนยันอีเมลของคุณ",
    heading: "ยืนยันอีเมลของคุณ",
    expiry:
      "รหัสจะหมดอายุใน 10 นาที หากคุณไม่ได้ขอรหัสนี้ โปรดเพิกเฉยต่ออีเมลนี้",
  },
  fr: {
    subject: "Vérifiez votre adresse e-mail",
    heading: "vérifiez votre adresse e-mail",
    expiry:
      "Ce code expire dans 10 minutes. Si vous ne l'avez pas demandé, ignorez cet e-mail.",
  },
  ja: {
    subject: "メールアドレスを確認してください",
    heading: "メールアドレスを確認してください",
    expiry:
      "このコードは10分で有効期限が切れます。心当たりのない場合は、このメールを無視してください。",
  },
  ar: {
    subject: "تحقق من بريدك الإلكتروني",
    heading: "تحقق من بريدك الإلكتروني",
    expiry:
      "تنتهي صلاحية هذا الرمز خلال 10 دقائق. إذا لم تطلبه، فتجاهل هذه الرسالة.",
  },
  de: {
    subject: "E-Mail-Adresse bestätigen",
    heading: "E-Mail-Adresse bestätigen",
    expiry:
      "Dieser Code läuft in 10 Minuten ab. Falls du ihn nicht angefordert hast, ignoriere diese E-Mail.",
  },
  es: {
    subject: "Verifica tu correo electrónico",
    heading: "verifica tu correo electrónico",
    expiry:
      "Este código caduca en 10 minutos. Si no lo solicitaste, ignora este correo electrónico.",
  },
  it: {
    subject: "Verifica il tuo indirizzo email",
    heading: "verifica il tuo indirizzo email",
    expiry:
      "Questo codice scade tra 10 minuti. Se non l'hai richiesto, ignora questa email.",
  },
  pt: {
    subject: "Verifique seu e-mail",
    heading: "verifique seu e-mail",
    expiry:
      "Este código expira em 10 minutos. Se você não o solicitou, ignore este e-mail.",
  },
  nl: {
    subject: "Verifieer je e-mailadres",
    heading: "verifieer je e-mailadres",
    expiry:
      "Deze code verloopt over 10 minuten. Als je hem niet hebt aangevraagd, negeer deze e-mail.",
  },
  ko: {
    subject: "이메일 주소를 확인해 주세요",
    heading: "이메일 주소를 확인해 주세요",
    expiry:
      "이 코드는 10분 후에 만료됩니다. 본인이 요청하지 않은 경우 이 이메일을 무시하세요.",
  },
  zh: {
    subject: "验证您的电子邮箱",
    heading: "验证您的电子邮箱",
    expiry: "验证码将在 10 分钟后失效。如非本人操作，请忽略此邮件。",
  },
  vi: {
    subject: "Xác minh địa chỉ email của bạn",
    heading: "xác minh địa chỉ email của bạn",
    expiry:
      "Mã này sẽ hết hạn sau 10 phút. Nếu bạn không yêu cầu, hãy bỏ qua email này.",
  },
  id: {
    subject: "Verifikasi email Anda",
    heading: "verifikasi email Anda",
    expiry:
      "Kode ini akan kedaluwarsa dalam 10 menit. Jika Anda tidak memintanya, abaikan email ini.",
  },
  ms: {
    subject: "Sahkan e-mel anda",
    heading: "sahkan e-mel anda",
    expiry:
      "Kod ini akan luput dalam 10 minit. Jika anda tidak memintanya, abaikan e-mel ini.",
  },
  hi: {
    subject: "अपना ईमेल सत्यापित करें",
    heading: "अपना ईमेल सत्यापित करें",
    expiry:
      "यह कोड 10 मिनट में समाप्त हो जाएगा। अगर आपने यह नहीं मांगा, तो इस ईमेल को नज़रअंदाज़ करें।",
  },
  bn: {
    subject: "আপনার ইমেল ঠিকানা যাচাই করুন",
    heading: "আপনার ইমেল ঠিকানা যাচাই করুন",
    expiry:
      "এই কোডের মেয়াদ 10 মিনিট পরে শেষ হবে। আপনি যদি এটি চাননি, তাহলে এই ইমেলটি উপেক্ষা করুন।",
  },
  ru: {
    subject: "Подтвердите адрес электронной почты",
    heading: "подтвердите адрес электронной почты",
    expiry:
      "Этот код действителен 10 минут. Если вы его не запрашивали, проигнорируйте это письмо.",
  },
  tr: {
    subject: "E-posta adresinizi doğrulayın",
    heading: "e-posta adresinizi doğrulayın",
    expiry:
      "Bu kodun geçerlilik süresi 10 dakikadır. Kodu siz istemediyseniz, bu e-postayı görmezden gelin.",
  },
  pl: {
    subject: "Zweryfikuj swój adres e-mail",
    heading: "zweryfikuj swój adres e-mail",
    expiry:
      "Ten kod wygaśnie po 10 minutach. Jeśli to nie Ty, zignoruj tę wiadomość.",
  },
  sv: {
    subject: "Bekräfta din e-postadress",
    heading: "bekräfta din e-postadress",
    expiry:
      "Koden upphör att gälla om 10 minuter. Om du inte har begärt den, ignorera det här e-postmeddelandet.",
  },
  da: {
    subject: "Bekræft din e-mailadresse",
    heading: "bekræft din e-mailadresse",
    expiry:
      "Koden udløber om 10 minutter. Hvis du ikke har bedt om den, kan du ignorere denne e-mail.",
  },
  no: {
    subject: "Bekreft e-postadressen din",
    heading: "bekreft e-postadressen din",
    expiry:
      "Koden utløper om 10 minutter. Hvis du ikke har bedt om den, kan du ignorere denne e-posten.",
  },
  fi: {
    subject: "Vahvista sähköpostiosoitteesi",
    heading: "vahvista sähköpostiosoitteesi",
    expiry:
      "Koodi on voimassa 10 minuutin ajan. Jos et pyytänyt sitä, voit jättää tämän sähköpostin huomiotta.",
  },
};

describe("verification-code template", () => {
  test("defaults to English", async () => {
    const html = await render(VerificationCode, { code: "123456" });
    expect(html).toContain('lang="en"');
    expect(html).toContain("verify your email");
    expect(html).toContain("123456");
    expect(html).toContain(
      "expires in 10 minutes. never requested it? ignore this",
    );
    expect(html).toContain('src="https://infra.2pm.io/static/logo.png"');
    expect(html).toContain('alt="2pm"');
    expect(html).toContain('width="51"');
    expect(html).toContain('height="16"');
    expect(html).not.toContain("<style");
    expect(html).not.toContain("<svg");
    expect(html).toContain('aria-label="Verification code 123456"');
    expect(html).toContain(">1</span><!-- --><span");
    expect(
      html.match(/src="https:\/\/infra\.2pm\.io\/static\/logo\.png"/g),
    ).toHaveLength(1);
    expect(html).toContain("width:30px");
    expect(html).toContain("height:36px");
    expect(html).toContain("font-size:16px");
    expect(html).toContain("background:#eff0f1");
    expect(html).not.toContain("border:1px solid #d3d5d8");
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

  test("renders every 2pm-web locale with its exact tag", async () => {
    for (const locale of locales) {
      const copy = copyByLocale[locale];
      const html = await render(VerificationCode, {
        code: "123456",
        locale,
      });
      // react-email escapes apostrophes in text nodes as &#x27;.
      const text = html.replaceAll("&#x27;", "'");
      expect(html).toContain(`lang="${locale}"`);
      expect(text).toContain(copy.heading);
      expect(text).toContain(copy.expiry);
      expect(getSubject("verification-code", locale)).toBe(copy.subject);
    }
  });

  test("falls back to the base language for regional variants", async () => {
    const html = await render(VerificationCode, {
      code: "123456",
      locale: "th-TH",
    });
    const copy = copyByLocale.th;
    expect(html).toContain('lang="th-TH"');
    expect(html).toContain(copy.heading);
    expect(html).toContain(copy.expiry);
    expect(getSubject("verification-code", "th-TH")).toBe(copy.subject);
  });

  test("falls back to English for unsupported languages", async () => {
    const html = await render(VerificationCode, {
      code: "123456",
      locale: "zu-ZA",
    });
    const copy = copyByLocale.en;
    expect(html).toContain('lang="zu-ZA"');
    expect(html).toContain(copy.heading);
    expect(html).toContain(copy.expiry);
    expect(getSubject("verification-code", "zu-ZA")).toBe(copy.subject);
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
