/** Wording for the "reset your password" email, per language. */
const COPY = {
  mk: {
    subject: 'Ресетирање на лозинката за CarMarket365',
    heading: 'Ресетирајте ја лозинката',
    greeting: 'Здраво',
    body: 'Добивме барање за ресетирање на вашата лозинка. Кликнете на копчето подолу за да поставите нова лозинка:',
    button: 'Ресетирај лозинка',
    note: 'Линкот важи 1 час. Ако не сте побарале нова лозинка, слободно занемарете ја оваа порака.',
    rights: 'Сите права се задржани.',
    text: 'Поставете нова лозинка за CarMarket365:',
  },
  sq: {
    subject: 'Rivendosja e fjalëkalimit për CarMarket365',
    heading: 'Rivendosni fjalëkalimin',
    greeting: 'Përshëndetje',
    body: 'Morëm një kërkesë për të rivendosur fjalëkalimin tuaj. Klikoni butonin më poshtë për të vendosur një fjalëkalim të ri:',
    button: 'Rivendos fjalëkalimin',
    note: 'Lidhja vlen për 1 orë. Nëse nuk e keni kërkuar ju, mund ta shpërfillni këtë mesazh.',
    rights: 'Të gjitha të drejtat e rezervuara.',
    text: 'Vendosni një fjalëkalim të ri për CarMarket365:',
  },
  en: {
    subject: 'Reset Your CarMarket365 Password',
    heading: 'Reset Your Password',
    greeting: 'Hi',
    body: 'We received a request to reset your password. Click the button below to create a new password:',
    button: 'Reset Password',
    note: "This link will expire in 1 hour. If you didn't request a password reset, you can safely ignore this email.",
    rights: 'All rights reserved.',
    text: 'Reset your CarMarket365 password:',
  },
};

/** Macedonian is the default, as in the price drop email. `safeName` must already be HTML-escaped. */
export function passwordResetEmail(language: string | undefined | null, safeName: string, resetUrl: string) {
  const lang = language === 'sq' || language === 'en' ? language : 'mk';
  const copy = COPY[lang];

  return {
    subject: copy.subject,
    html: `
        <div lang="${lang}" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #000; padding: 24px; text-align: center;">
            <h1 style="color: #fff; margin: 0; font-size: 24px;">CarMarket365</h1>
          </div>
          <div style="padding: 32px 24px;">
            <h2 style="color: #111;">${copy.heading}</h2>
            <p style="color: #555; line-height: 1.6;">${copy.greeting}${safeName ? ' ' + safeName : ''},</p>
            <p style="color: #555; line-height: 1.6;">${copy.body}</p>
            <div style="text-align: center; margin: 32px 0;">
              <a href="${resetUrl}" style="display: inline-block; background: #000; color: #fff; padding: 14px 40px; border-radius: 24px; text-decoration: none; font-weight: bold;">
                ${copy.button}
              </a>
            </div>
            <p style="color: #999; font-size: 13px; line-height: 1.6;">${copy.note}</p>
          </div>
          <div style="background: #f5f5f5; padding: 16px 24px; text-align: center; color: #999; font-size: 12px;">
            &copy; ${new Date().getFullYear()} CarMarket365. ${copy.rights}
          </div>
        </div>
      `,
    text: `${copy.text} ${resetUrl}\n\n${copy.note}`,
  };
}
