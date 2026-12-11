import { google } from "googleapis";

function formatPrivateKey(key: string | undefined) {
  if (!key) return undefined;
  let cleaned = key.replace(/"/g, '').replace(/\\n/g, '').replace(/\n/g, '');
  cleaned = cleaned.replace('-----BEGIN PRIVATE KEY-----', '').replace('-----END PRIVATE KEY-----', '').replace(/\s+/g, '');
  return `-----BEGIN PRIVATE KEY-----\n${cleaned.match(/.{1,64}/g)?.join('\n')}\n-----END PRIVATE KEY-----\n`;
}

// Scope drive penuh: drive.file tidak bisa menulis ke folder yang tidak dibuat aplikasi ini.
export function googleAuth() {
  return new google.auth.GoogleAuth({
    credentials: {
      client_email: process.env.GOOGLE_CLIENT_EMAIL,
      private_key: formatPrivateKey(process.env.GOOGLE_PRIVATE_KEY),
    },
    scopes: [
      "https://www.googleapis.com/auth/drive",
      "https://www.googleapis.com/auth/spreadsheets",
    ],
  });
}
