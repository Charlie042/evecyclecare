type WelcomeEmailParams = {
  siteUrl: string;
  communityUrl: string;
};

function asset(siteUrl: string, path: string) {
  return `${siteUrl.replace(/\/$/, "")}${path}`;
}

export function welcomeEmailSubject() {
  return "Welcome to Eve's Inner Circle";
}

export function welcomeEmailText({ communityUrl }: WelcomeEmailParams) {
  return `Hi there,

Welcome to Eve's Inner Circle!

Thank you for showing interest in Eve and our upcoming menstrual relief cream. We're excited to have you follow along as we work towards bringing you another option for managing menstrual discomfort.

Eve is building a women's cycle care community where women can connect, learn, share experiences and have honest conversations about their health and wellbeing.

We've created this space for women to feel comfortable talking about the things they experience, asking questions, sharing their struggles and learning from one another without feeling judged.

Here's what you can look forward to:

• A community of women: Connect with other women, share experiences and realise you're not alone in what you go through.
• Access to health professionals: Engage with medical professionals in our community, ask questions and get guidance on women's health and cycle-related concerns.
• Open conversations: Have honest discussions about periods, menstrual discomfort, hormonal changes and other aspects of women's health.
• Learning sessions: Participate in educational conversations, interactive sessions and regular community hangouts.
• Eve updates: Get first-hand updates on our products, upcoming releases, opportunities and everything we're building.

This is a free community, and there's room for your voice, your questions and your experiences.

Whether you want to learn something new, share what you've been experiencing, ask a question or simply connect with other women, you're welcome here.

Ready to meet your circle?
Join Eve's Inner Circle: ${communityUrl}

We look forward to having you!

With love,
Team Eve
Eve | 360 Cycle Care`;
}

export function welcomeEmailHtml({ siteUrl, communityUrl }: WelcomeEmailParams) {
  const heart = asset(siteUrl, "/images/eve-heart-orange.png");
  const wordmark = asset(siteUrl, "/images/eve-wordmark-ink.png");

  const benefits = [
    {
      title: "A community of women",
      body: "Connect with other women, share experiences and realise you're not alone in what you go through.",
    },
    {
      title: "Access to health professionals",
      body: "Engage with medical professionals in our community, ask questions and get guidance on women's health and cycle-related concerns.",
    },
    {
      title: "Open conversations",
      body: "Have honest discussions about periods, menstrual discomfort, hormonal changes and other aspects of women's health.",
    },
    {
      title: "Learning sessions",
      body: "Participate in educational conversations, interactive sessions and regular community hangouts.",
    },
    {
      title: "Eve updates",
      body: "Get first-hand updates on our products, upcoming releases, opportunities and everything we're building.",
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

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light">
  <meta name="supported-color-schemes" content="light">
  <title>Welcome to Eve's Inner Circle</title>
</head>
<body style="margin:0;padding:0;background:#F6EFE7;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">
    Welcome to Eve's Inner Circle — your free women's cycle care community.
  </div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F6EFE7;margin:0;padding:0;">
    <tr>
      <td align="center" style="padding:24px 12px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border-radius:12px;overflow:hidden;box-shadow:0 2px 6px rgba(29,18,16,0.06),0 18px 40px rgba(29,18,16,0.08);">
          <tr>
            <td style="background:#88AFD4;padding:11px 16px;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#8B0002;text-align:center;">
              Pre-launch · Eve's Inner Circle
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
              <h1 style="margin:0;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-weight:400;font-size:28px;line-height:1.25;color:#150D0B;">
                Welcome to Eve's
                <span style="font-family:Georgia,'Times New Roman',serif;font-size:34px;color:#EC531B;">Inner Circle</span>
              </h1>
              <p style="margin:16px 0 0 0;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:16px;line-height:1.6;color:#150D0B;">
                Hi there,
              </p>
              <p style="margin:14px 0 0 0;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:15px;line-height:1.65;color:#4A3A33;">
                Thank you for showing interest in Eve and our upcoming menstrual relief cream. We're excited to have you follow along as we work towards bringing you another option for managing menstrual discomfort.
              </p>
              <p style="margin:14px 0 0 0;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:15px;line-height:1.65;color:#4A3A33;">
                Eve is building a women's cycle care community where women can connect, learn, share experiences and have honest conversations about their health and wellbeing.
              </p>
              <p style="margin:14px 0 0 0;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:15px;line-height:1.65;color:#4A3A33;">
                We've created this space for women to feel comfortable talking about the things they experience, asking questions, sharing their struggles and learning from one another without feeling judged.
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
                Here's what you can look forward to:
              </p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                ${benefitRows}
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding:8px 28px 0 28px;">
              <p style="margin:0;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:15px;line-height:1.65;color:#4A3A33;">
                This is a free community, and there's room for your voice, your questions and your experiences.
              </p>
              <p style="margin:14px 0 0 0;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:15px;line-height:1.65;color:#4A3A33;">
                Whether you want to learn something new, share what you've been experiencing, ask a question or simply connect with other women, you're welcome here.
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding:32px 28px 8px 28px;" align="center">
              <p style="margin:0 0 18px 0;font-family:Georgia,'Times New Roman',serif;font-size:28px;line-height:1.2;color:#EC531B;">
                Ready to meet your circle?
              </p>
              <a href="${communityUrl}" style="display:inline-block;background:#EC531B;color:#FFFFFF;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-weight:700;font-size:15px;text-decoration:none;padding:16px 28px;border-radius:6px;">
                Join Eve's Inner Circle
              </a>
            </td>
          </tr>

          <tr>
            <td style="padding:28px 28px 8px 28px;">
              <p style="margin:0;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:15px;line-height:1.65;color:#4A3A33;">
                We look forward to having you!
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
                You received this because you joined the Eve community waitlist.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
