type WelcomeEmailParams = {
  siteUrl: string;
  communityUrl?: string | null;
  unsubscribeUrl?: string | null;
};

function asset(siteUrl: string, path: string) {
  return `${siteUrl.replace(/\/$/, "")}${path}`;
}

export function welcomeEmailSubject() {
  return "You're on the Eve waitlist";
}

export function welcomeEmailText({ unsubscribeUrl }: WelcomeEmailParams) {
  return `Hello there,

Thank you for joining the waitlist for Eve's upcoming menstrual cramp relief cream!

We're building something for women who experience menstrual cramps and want a pill-free option for managing the discomfort.

Our goal: To reduce reliance on pain medication for menstrual cramp relief by developing alternative approaches that fit more easily into women's everyday lives.

Here's what being on our waitlist means for you:

• First access: Be among the first to know when our cream launches.
• 15% off: Enjoy an exclusive 15% discount at launch.
• Product updates: Follow our journey at Eve and stay updated on other products and innovations we're developing.
• Exclusive offers: Receive other special and exclusive offers.

Thank you for being part of what we're building.

With love,
Team Eve

EVE · 360 CYCLE CARE

You received this because you joined the Eve waitlist.
${unsubscribeUrl ? `Unsubscribe: ${unsubscribeUrl}` : ""}`;
}

export function welcomeEmailHtml({
  siteUrl,
  unsubscribeUrl,
}: WelcomeEmailParams) {
  const heart = asset(siteUrl, "/images/eve-heart-orange.png");
  const wordmark = asset(siteUrl, "/images/eve-wordmark-ink.png");

  const benefits = [
    {
      title: "First access",
      body: "Be among the first to know when our cream launches.",
    },
    {
      title: "15% off",
      body: "Enjoy an exclusive 15% discount at launch.",
    },
    {
      title: "Product updates",
      body: "Follow our journey at Eve and stay updated on other products and innovations we're developing.",
    },
    {
      title: "Exclusive offers",
      body: "Receive other special and exclusive offers.",
    },
  ];

  const benefitRows = benefits
    .map(
      (item) => `
      <tr>
        <td style="padding:0 0 14px 0;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#FFFAF5;border:1px solid #E8DDD2;border-radius:10px;">
            <tr>
              <td style="padding:16px 18px;border-top:3px solid #EC531B;border-radius:10px;">
                <p style="margin:0 0 6px 0;font-family:Georgia,'Times New Roman',serif;font-size:20px;line-height:1.2;color:#EC531B;">
                  ${item.title}
                </p>
                <p style="margin:0;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:14px;line-height:1.55;color:#4A3A33;">
                  ${item.body}
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>`,
    )
    .join("");

  const unsubHtml = unsubscribeUrl
    ? `<p style="margin:10px 0 0 0;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:11px;line-height:1.5;color:#8B6F62;">
        <a href="${unsubscribeUrl}" style="color:#8B6F62;text-decoration:underline;">Unsubscribe</a>
        from waitlist emails ·
        <a href="${siteUrl.replace(/\/$/, "")}/privacy" style="color:#8B6F62;text-decoration:underline;">Privacy Policy</a>
      </p>`
    : `<p style="margin:10px 0 0 0;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:11px;line-height:1.5;color:#8B6F62;">
        <a href="${siteUrl.replace(/\/$/, "")}/privacy" style="color:#8B6F62;text-decoration:underline;">Privacy Policy</a>
      </p>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light">
  <meta name="supported-color-schemes" content="light">
  <title>You're on the Eve waitlist</title>
</head>
<body style="margin:0;padding:0;background:#F6EFE7;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">
    Thank you for joining the waitlist for Eve's upcoming menstrual cramp relief cream.
  </div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F6EFE7;margin:0;padding:0;">
    <tr>
      <td align="center" style="padding:24px 12px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border-radius:12px;overflow:hidden;box-shadow:0 2px 6px rgba(29,18,16,0.06),0 18px 40px rgba(29,18,16,0.08);">
          <tr>
            <td style="background:#88AFD4;padding:11px 16px;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#8B0002;text-align:center;">
              Pre-launch · Waitlist
            </td>
          </tr>

          <tr>
            <td style="padding:32px 28px 8px 28px;" align="center">
              <img src="${wordmark}" width="76" alt="Eve" style="display:block;border:0;outline:none;width:76px;height:auto;">
              <p style="margin:14px 0 0 0;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#8B6F62;">
                360 Cycle Care
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding:18px 28px 0 28px;" align="center">
              <img src="${heart}" width="34" alt="" style="display:block;border:0;outline:none;width:34px;height:auto;">
            </td>
          </tr>

          <tr>
            <td style="padding:18px 28px 0 28px;" align="left">
              <p style="margin:0;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:16px;line-height:1.6;color:#150D0B;">
                Hello there,
              </p>
              <p style="margin:14px 0 0 0;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:15px;line-height:1.65;color:#4A3A33;">
                Thank you for joining the waitlist for Eve's upcoming menstrual cramp relief cream!
              </p>
              <p style="margin:14px 0 0 0;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:15px;line-height:1.65;color:#4A3A33;">
                We're building something for women who experience menstrual cramps and want a pill-free option for managing the discomfort.
              </p>
              <p style="margin:14px 0 0 0;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:15px;line-height:1.65;color:#4A3A33;">
                <strong style="color:#150D0B;">Our goal:</strong> To reduce reliance on pain medication for menstrual cramp relief by developing alternative approaches that fit more easily into women's everyday lives.
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding:28px 28px 8px 28px;">
              <div style="width:56px;height:1px;background:#88AFD4;line-height:1px;font-size:1px;">&nbsp;</div>
            </td>
          </tr>

          <tr>
            <td style="padding:8px 28px 0 28px;">
              <p style="margin:0 0 18px 0;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:15px;line-height:1.6;color:#150D0B;">
                Here's what being on our waitlist means for you:
              </p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                ${benefitRows}
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding:20px 28px 8px 28px;">
              <p style="margin:0;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:15px;line-height:1.65;color:#4A3A33;">
                Thank you for being part of what we're building.
              </p>
              <p style="margin:18px 0 0 0;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:15px;line-height:1.65;color:#150D0B;">
                With love,<br>
                <strong>Team Eve</strong>
              </p>
              <p style="margin:8px 0 0 0;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#8B6F62;">
                Eve · 360 Cycle Care
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding:24px 28px 28px 28px;text-align:center;border-top:1px solid #E8DDD2;">
              <p style="margin:0;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:11px;line-height:1.5;color:#8B6F62;">
                You received this because you joined the Eve waitlist.
              </p>
              ${unsubHtml}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
