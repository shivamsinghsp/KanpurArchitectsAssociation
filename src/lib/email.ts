import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '465'),
  secure: process.env.SMTP_PORT === '465', // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function sendArchitectWelcomeEmail(toEmail: string, name: string, plainPassword: string) {
  try {
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
        <h2 style="color: #B78B5A;">Welcome to Kanpur Architect Association</h2>
        <p>Dear ${name},</p>
        <p>Your membership application has been <strong>approved</strong> by the administrator.</p>
        <p>You can now log in to the members portal and manage your profile (update your portfolio, bio, experience, etc.) which will reflect directly on the members directory.</p>
        <div style="background-color: #F5F0EB; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p style="margin: 0 0 10px 0;"><strong>Your Login Credentials:</strong></p>
          <p style="margin: 0 0 5px 0;"><strong>Email:</strong> ${toEmail}</p>
          <p style="margin: 0;"><strong>Password:</strong> ${plainPassword}</p>
        </div>
        <p>Please log in and update your password or profile as needed.</p>
        <p>Best Regards,<br/>Kanpur Architect Association</p>
      </div>
    `;

    const info = await transporter.sendMail({
      from: `"KAA Members Portal" <${process.env.SMTP_USER}>`,
      to: toEmail,
      subject: "Membership Approved - Your Login Credentials",
      html: htmlContent,
    });

    console.log("Message sent: %s", info.messageId);
    return true;
  } catch (error) {
    console.error("Error sending email: ", error);
    return false;
  }
}

export async function sendPasswordResetEmail(toEmail: string, name: string, resetLink: string) {
  try {
    const htmlContent = `
      <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #1A1A1A; background: #ffffff;">
        <div style="background: linear-gradient(135deg, #1A1A1A 0%, #2A2A2A 100%); padding: 40px 30px; text-align: center; border-radius: 12px 12px 0 0;">
          <h1 style="color: #B78B5A; font-size: 24px; margin: 0 0 8px 0; letter-spacing: 2px; text-transform: uppercase;">Kanpur Architect Association</h1>
          <p style="color: rgba(255,255,255,0.6); font-size: 12px; margin: 0; letter-spacing: 1px; text-transform: uppercase;">Password Reset Request</p>
        </div>
        <div style="padding: 40px 30px;">
          <p style="font-size: 16px; margin: 0 0 20px 0;">Dear <strong>${name}</strong>,</p>
          <p style="font-size: 15px; color: #555; line-height: 1.7; margin: 0 0 24px 0;">
            We received a request to reset your password. Click the button below to create a new password. This link will expire in <strong>1 hour</strong>.
          </p>
          <div style="text-align: center; margin: 32px 0;">
            <a href="${resetLink}" style="display: inline-block; background: #B78B5A; color: #ffffff; text-decoration: none; padding: 16px 48px; border-radius: 12px; font-size: 14px; font-weight: bold; letter-spacing: 1.5px; text-transform: uppercase;">
              Reset Password
            </a>
          </div>
          <p style="font-size: 13px; color: #999; line-height: 1.6; margin: 24px 0 0 0;">
            If you did not request this password reset, please ignore this email. Your account will remain secure.
          </p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;" />
          <p style="font-size: 12px; color: #aaa; text-align: center; margin: 0;">
            &copy; Kanpur Architect Association &bull; This is an automated message
          </p>
        </div>
      </div>
    `;

    const info = await transporter.sendMail({
      from: `"KAA Members Portal" <${process.env.SMTP_USER}>`,
      to: toEmail,
      subject: "Password Reset - Kanpur Architect Association",
      html: htmlContent,
    });

    console.log("Password reset email sent: %s", info.messageId);
    return true;
  } catch (error) {
    console.error("Error sending password reset email: ", error);
    return false;
  }
}
