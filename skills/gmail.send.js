import fs from "fs";
import { google } from "googleapis";

export async function run({ summary }) {
  if (!summary) {
    throw new Error("No summary provided to gmail.send");
  }

  const credentials = JSON.parse(
    fs.readFileSync("./gmail_credentials.json", "utf-8")
  );

  const { client_id, client_secret, redirect_uris } =
    credentials.installed;

  const oAuth2Client = new google.auth.OAuth2(
    client_id,
    client_secret,
    redirect_uris[0]
  );

  oAuth2Client.setCredentials(
    JSON.parse(fs.readFileSync("./token.json", "utf-8"))
  );

  const gmail = google.gmail({ version: "v1", auth: oAuth2Client });

  const message = [
    "To: studytime.site@gmail.com",
    "Subject: Daily Email Summary",
    "Content-Type: text/plain; charset=utf-8",
    "",
    summary
  ].join("\n");

  const encodedMessage = Buffer.from(message)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");

  await gmail.users.messages.send({
    userId: "me",
    requestBody: {
      raw: encodedMessage
    }
  });

  return "Email sent successfully";
}