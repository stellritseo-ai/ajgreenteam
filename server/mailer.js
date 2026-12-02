import nodemailer from 'nodemailer';

let transporter;

function getTransporter() {
  if (!transporter) {
    const port = Number(process.env.SMTP_PORT || 465);
    const secure = process.env.SMTP_SECURE
      ? process.env.SMTP_SECURE === 'true'
      : port === 465;

    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtppro.zoho.com',
      port,
      secure,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }
  return transporter;
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function sendQuoteEmail({
  name,
  phone,
  email,
  zip_code,
  message,
  formSource,
  pageUrl,
  clientIp,
  clientCountry,
}) {
  const smtpUser = process.env.SMTP_USER;
  const mailTo = process.env.MAIL_TO || smtpUser;
  const fromName = process.env.MAIL_FROM_NAME || 'AJ Green Team Website';

  if (!smtpUser || !process.env.SMTP_PASS) {
    throw new Error('SMTP credentials are not configured in .env');
  }

  const subject = `New Quote Request from ${name || phone} — AJ Green Team`;
  const submittedAt = new Date().toLocaleString('en-US', {
    timeZone: 'America/New_York',
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const textBody = [
    'New Lead / Quote Request — AJ Green Team',
    '========================================',
    `Name: ${name || '(Not provided)'}`,
    `Phone: ${phone}`,
    `Email: ${email || '(Not provided)'}`,
    `Zip Code: ${zip_code || '(Not provided)'}`,
    `Message:\n${message}`,
    '',
    '--- Submission Details ---',
    `Form: ${formSource || 'Contact Form'}`,
    `Page: ${pageUrl || 'N/A'}`,
    `Submitted (ET): ${submittedAt}`,
    `IP: ${clientIp || 'Unknown'} (${clientCountry || 'Unknown'})`,
  ].join('\n');

  const htmlBody = `
  <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; background: #f8fbec; padding: 24px; border-radius: 14px;">
    <div style="background: #0b1712; color: #ffffff; padding: 22px 26px; border-radius: 12px 12px 0 0; border-bottom: 4px solid #078000;">
      <p style="margin: 0 0 6px; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em; color: #d8f274; font-weight: 700;">AJ Green Team Lead Notification</p>
      <h1 style="margin: 0; font-size: 22px; color: #ffffff;">New Quote Request</h1>
    </div>
    <div style="background: #ffffff; padding: 26px; border-radius: 0 0 12px 12px; border: 1px solid #e2ece0; border-top: 0;">
      <table style="width: 100%; border-collapse: collapse; font-size: 15px; color: #0b1712;">
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid #eef3ec; width: 130px; font-weight: 700; color: #37755c;">Name</td>
          <td style="padding: 10px 0; border-bottom: 1px solid #eef3ec;">${escapeHtml(name || 'Not provided')}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid #eef3ec; font-weight: 700; color: #37755c;">Phone</td>
          <td style="padding: 10px 0; border-bottom: 1px solid #eef3ec;"><a href="tel:${escapeHtml(phone)}" style="color: #078000; font-weight: 700; text-decoration: none;">${escapeHtml(phone)}</a></td>
        </tr>
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid #eef3ec; font-weight: 700; color: #37755c;">Email</td>
          <td style="padding: 10px 0; border-bottom: 1px solid #eef3ec;">${email ? `<a href="mailto:${escapeHtml(email)}" style="color: #078000;">${escapeHtml(email)}</a>` : 'Not provided'}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid #eef3ec; font-weight: 700; color: #37755c;">Zip Code</td>
          <td style="padding: 10px 0; border-bottom: 1px solid #eef3ec;">${escapeHtml(zip_code || 'Not provided')}</td>
        </tr>
        <tr>
          <td style="padding: 12px 0; vertical-align: top; font-weight: 700; color: #37755c;">Message</td>
          <td style="padding: 12px 0; white-space: pre-wrap; line-height: 1.6;">${escapeHtml(message)}</td>
        </tr>
      </table>
      <div style="margin-top: 20px; padding-top: 14px; border-top: 1px solid #eef3ec; font-size: 12.5px; color: #595959;">
        <strong>Form:</strong> ${escapeHtml(formSource || 'Contact Form')}<br />
        <strong>Page:</strong> ${escapeHtml(pageUrl || 'N/A')}<br />
        <strong>Submitted (ET):</strong> ${escapeHtml(submittedAt)}<br />
        <strong>Visitor IP / Country:</strong> ${escapeHtml(clientIp || 'Unknown')} (${escapeHtml(clientCountry || 'Unknown')})
      </div>
    </div>
  </div>`;

  const mailOptions = {
    from: `"${fromName}" <${smtpUser}>`,
    to: mailTo,
    subject,
    text: textBody,
    html: htmlBody,
  };

  if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    mailOptions.replyTo = email;
  }

  return getTransporter().sendMail(mailOptions);
}
