/** Checks the mail settings in .env by sending one email: npm run test-email -- you@example.com */
import './db.mjs'; // loads .env
import { sendEmail } from './email.mjs';

const to = process.argv[2];
if (!to) {
  console.error('Add an address to send to: npm run test-email -- you@example.com');
  process.exit(1);
}
try {
  const sent = await sendEmail(to, 'Your store can send emails', 'This is a test from The Protein Forest. Order emails will arrive like this one.');
  console.log(sent ? `Sent to ${to}. Check the inbox and the spam folder.` : 'Fill in SMTP_HOST, SMTP_USER and SMTP_PASSWORD in .env first.');
  process.exit(sent ? 0 : 1);
} catch (err) {
  console.error(`Not sent: ${err.message}`);
  process.exit(1);
}
