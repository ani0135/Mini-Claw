import fs from "fs";
import readline from "readline";
import { google } from "googleapis";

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

const SCOPES = [
  "https://www.googleapis.com/auth/gmail.readonly",
  "https://www.googleapis.com/auth/gmail.send"
];
const authUrl = oAuth2Client.generateAuthUrl({
  access_type: "offline",
  scope: SCOPES,
});

console.log("\nAuthorize this app by visiting this URL:\n");
console.log(authUrl);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("\nEnter the code from that page here: ", async (code) => {
  try {
    const { tokens } = await oAuth2Client.getToken(code);
    oAuth2Client.setCredentials(tokens);

    fs.writeFileSync("./token.json", JSON.stringify(tokens, null, 2));
    console.log("\n✅ token.json generated successfully!");
  } catch (err) {
    console.error("Error retrieving access token", err);
  }
  rl.close();
});