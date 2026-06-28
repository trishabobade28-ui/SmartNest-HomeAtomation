const nodemailer = require('nodemailer');

/**
 * Send an email notification using Nodemailer.
 * Falls back gracefully to console log if credentials are default/unconfigured.
 */
const sendEmail = async ({ to, subject, html, text }) => {
  try {
    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS;

    if (!emailUser || !emailPass || emailUser.includes('your_nodemailer_email') || emailPass.includes('your_nodemailer_app_password')) {
      console.log('ℹ️ [Nodemailer] Credentials unconfigured. Simulating email send:');
      console.log(`  To: ${to}`);
      console.log(`  Subject: ${subject}`);
      console.log(`  Content Preview: ${text || html.substring(0, 100)}...`);
      return { success: true, simulated: true };
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: emailUser,
        pass: emailPass
      }
    });

    const mailOptions = {
      from: `"SmartNest Systems" <${emailUser}>`,
      to,
      subject,
      text,
      html
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('✉️ [Nodemailer] Email sent:', info.messageId);
    return { success: true, info };
  } catch (error) {
    console.error('❌ [Nodemailer] Error sending email:', error.message);
    return { success: false, error: error.message };
  }
};

module.exports = {
  sendEmail
};
