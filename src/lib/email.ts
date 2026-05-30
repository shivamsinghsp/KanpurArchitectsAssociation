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
