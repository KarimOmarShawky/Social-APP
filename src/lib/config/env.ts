import "dotenv/config";

const dbUrl = process.env.DB_URL;

if (!dbUrl) {
    throw new Error("DB_URL environment variable is required");
}

export const env = {
    db: {
        url: dbUrl
    },
    nodemailer: {
        user: process.env.NODEMAILER_USER,
        password: process.env.NODEMAILER_PASSWORD,
    },
};
