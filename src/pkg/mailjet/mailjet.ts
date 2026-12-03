import Mailjet from 'node-mailjet';
interface IMailjetConfig {
    apiKey: string;
    apiSecret: string;
    fromEmail: string;
    fromName: string;
}
export class MailjetProvider {
    private client : Mailjet;
    private readonly fromEmail : string;
    private readonly fromName : string;
    constructor(config: IMailjetConfig) {
        this.client = new Mailjet({
            apiKey: config.apiKey,
            apiSecret: config.apiSecret
        });
        this.fromEmail = config.fromEmail;
        this.fromName = config.fromName;
    }
    async sendMail(toEmail: string, subject: string, htmlContent: string) {
        return await this.client.post('send', { version: 'v3.1' }).request({
            Messages: [
                {
                    From: {
                        Email: this.fromEmail,
                        Name: this.fromName,
                    },
                    To: [
                        {
                            Email: toEmail,
                        },
                    ],
                    Subject: subject,
                    HTMLPart:
                        htmlContent,
                },
            ],
        });

    }
}  