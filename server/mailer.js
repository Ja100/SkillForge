require('dotenv').config();
const mailer = require("nodemailer");

const transporter = mailer.createTransport( {
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
    }
});

const sendEmail =  async (to, name) => {
    console.log("➡️ sendEmail function triggered with:", { to, name });
    try {
        const info = await transporter.sendMail( {
            from: `"SkillForge" <${process.env.SMTP_USER}>`,
            to: to,
            subject: "Welcome to SKILLFORGE",
            text: `Welcome onboard, ${name}!`,
            html: `
                <div style="font-family: sans-serif; padding: 20px; color: #333;">
                    <h2>Welcome onboard, ${name}! 🎉</h2>
                    <p>Thank you for signing up with SKILLFORGE. Your account has been successfully created.</p>
                </div>
            `
        });
        console.log(`✉️ Email sent successfully! Message ID: ${info.messageId}`);
    } catch (error) {
        console.error('Error while sending mail:', error);
    }
}

module.exports = sendEmail;