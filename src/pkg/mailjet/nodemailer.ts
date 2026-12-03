import { createTransport } from "nodemailer";
import { env } from "../../lib/config/env";

export class NodemailerProvider {
  private client: ReturnType<typeof createTransport>;

  constructor(config:any) {
   

    const { user, password } = config;
    this.client = createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: {
        user,
        pass: password,
      },
    });
  }

   sendMail(toEmail: string, subject: string, htmlContent: string) = async => {
    return this.client.sendMail({
      from: this.fromEmail,
      to: toEmail,
      subject,
      html: htmlContent,
    });
  }
}
