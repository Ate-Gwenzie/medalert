const nodemailer = require('nodemailer');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  const gmailUser = (process.env.GMAIL_USER || '').trim();
  const gmailPass = (process.env.GMAIL_APP_PASSWORD || '').trim();
  if (!gmailUser || !gmailPass) {
    return res.status(503).json({
      ok: false,
      missingEnv: true,
      error: 'Automatic Gmail sending requires GMAIL_USER and GMAIL_APP_PASSWORD in Vercel Environment Variables.'
    });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch (e) {
      return res.status(400).json({ ok: false, error: 'Invalid JSON request body.' });
    }
  }
  body = body || {};

  const to = String(body.to || '').trim();
  const subject = String(body.subject || '').trim();
  const text = String(body.text || '').trim();
  const status = String(body.status || '').trim();
  const attachment = body.attachment || null;

  if (!to || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) {
    return res.status(400).json({ ok: false, error: 'Valid recipient Gmail address is required.' });
  }
  if (!subject || !text) {
    return res.status(400).json({ ok: false, error: 'Email subject and body are required.' });
  }
  if (attachment && status !== 'Completed') {
    return res.status(400).json({
      ok: false,
      error: 'PDF report attachment is only allowed when the request status is Completed.'
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: gmailUser,
        pass: gmailPass
      }
    });

    const mailOptions = {
      from: `"MedAlert Campus Health" <${gmailUser}>`,
      to,
      subject,
      text
    };

    if (attachment && attachment.base64 && status === 'Completed') {
      mailOptions.attachments = [
        {
          filename: String(attachment.filename || 'MedAlert_Report.pdf').replace(/[^A-Za-z0-9._-]/g, '_'),
          content: Buffer.from(String(attachment.base64), 'base64'),
          contentType: 'application/pdf'
        }
      ];
    }

    const info = await transporter.sendMail(mailOptions);
    return res.status(200).json({
      ok: true,
      messageId: info && info.messageId ? info.messageId : 'sent',
      attachedPdf: Boolean(mailOptions.attachments)
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      error: err && err.message ? err.message : 'Failed to send email via Gmail SMTP.'
    });
  }
};
