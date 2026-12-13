/**
 * Lets an account see and manage every order in the store:
 *   npm run make-owner -- you@example.com
 * Sign up on the site first. Add "remove" after the email to take the access away.
 */
import { closeDatabase, query } from './db.mjs';

const [email, action] = process.argv.slice(2);
if (!email) {
  console.error('Add the email you signed up with: npm run make-owner -- you@example.com');
  process.exit(1);
}

try {
  const isOwner = action !== 'remove';
  const rows = await query('update accounts set is_owner = $2 where email = $1 returning name', [
    email.trim().toLowerCase(),
    isOwner
  ]);
  if (rows.length === 0) throw new Error(`No account uses ${email}. Sign up on the site first.`);
  console.log(isOwner ? `${email} is now the store owner. Open the owner dashboard at /owner.` : `${email} is no longer the store owner.`);
} catch (err) {
  console.error(err.message);
  process.exitCode = 1;
}
await closeDatabase();
