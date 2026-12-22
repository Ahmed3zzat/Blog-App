
import {
  createTransport,
  type SendMailOptions,
  type Transporter,
} from "nodemailer";

export class EmailService {
  private _transporter: Transporter;

  static subjects = {
    WELCOME: "Welcome to Blog App!",
    PASSWORD_RESET: "Password Reset Request",
    ACCOUNT_VERIFICATION: "Account Verification",
    NOTIFICATION: "New Notification",
    PROMOTION: "Exclusive Promotion",
  } as const;

  constructor() {
    const emailUser = process.env.EMAIL_USER;
    const emailPassword = process.env.EMAIL_PASSWORD;

    if (!emailUser || !emailPassword) {
      throw new Error("Email configuration is missing");
    }

    this._transporter = createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: emailUser,
        pass: emailPassword,
      },
    });
  }

  async verifyConnection() {
    return this._transporter.verify();
  }

  async sendEmail(data: SendMailOptions) {
    return this._transporter.sendMail({
      ...data,
      from: `Blog App <${process.env.EMAIL_USER}>`,
    });
  }
}
