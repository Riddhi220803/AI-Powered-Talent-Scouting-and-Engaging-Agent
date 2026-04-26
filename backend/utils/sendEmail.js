import { Resend } from "resend";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, "../../.env") });

export const sendMagicEmail = async (email, link) => {
  const resend = new Resend(process.env.RESEND_API_KEY);
  await resend.emails.send({
    from: "onboarding@resend.dev",
    to: email,
    subject: "Your Magic Login Link",
    html: `
      <h2>Login to your account</h2>
      <p>Click the link below:</p>
      <a href="${link}">${link}</a>
    `
  });
};
