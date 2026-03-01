import fs from "fs";

export function log(message) {
  const line = `[${new Date().toISOString()}] ${message}\n`;
  fs.appendFileSync("./logs/app.log", line);
  console.log(message);
}