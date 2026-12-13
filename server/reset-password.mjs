/**
 * For a customer who forgot their password:
 *   npm run reset-password -- customer@example.com
 * Prints a temporary password and logs the customer out everywhere. Check that the
 * request really comes from the owner of the email address before you run it.
 */
import { randomBytes } from 'node:crypto';
import { resetPassword } from './accountApi.mjs';
import { closeDatabase } from './db.mjs';

const email = process.argv[2];
if (!email) {
  console.error('Add the customer\'s email: npm run reset-password -- customer@example.com');
  process.exit(1);
}

const password = randomBytes(9).toString('base64url');
try {
  await resetPassword(email, password);
  console.log(`Temporary password for ${email}: ${password}`);
  console.log('Ask them to log in and change it under My Account > Password.');
} catch (err) {
  console.error(err.message);
  process.exitCode = 1;
}
await closeDatabase();
