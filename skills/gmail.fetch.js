import fs from "fs";
import { google } from "googleapis";

export async function run({ maxResults = 10 }) {
  const credentials = JSON.parse(
    fs.readFileSync("./gmail_credentials.json")
  );

  const { client_id, client_secret, redirect_uris } =
    credentials.installed;

  const oAuth2Client = new google.auth.OAuth2(
    client_id,
    client_secret,
    redirect_uris[0]
  );

  oAuth2Client.setCredentials(
    JSON.parse(fs.readFileSync("./token.json"))
  );

  const gmail = google.gmail({ version: "v1", auth: oAuth2Client });

  const res = await gmail.users.messages.list({
    userId: "me",
    q: "newer_than:1d",
    maxResults,
  });

  const messages = res.data.messages || [];

  let emailText = "";

  for (const msg of messages) {
    const detail = await gmail.users.messages.get({
      userId: "me",
      id: msg.id,
    });

    const headers = detail.data.payload.headers;

    const subject =
      headers.find(h => h.name === "Subject")?.value || "";
    const from =
      headers.find(h => h.name === "From")?.value || "";

    emailText += `From: ${from}\nSubject: ${subject}\n\n`;
  }

  return emailText;
}