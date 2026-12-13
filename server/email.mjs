/**
 * Emails about orders. They are sent through the mail account set in .env (see .env.example);
 * without one, nothing is sent and the store works as usual.
 */
import nodemailer from 'nodemailer';
import { loadCatalog } from './catalog.mjs';
import { query } from './db.mjs';

let transport;

/** Emails are on once a mail server is set, with a password when it needs a sign-in. */
export const emailsOn = () =>
  Boolean(process.env.SMTP_HOST && (!process.env.SMTP_USER || process.env.SMTP_PASSWORD));

/** Sends one email. Returns false when no mail account is set up. */
export async function sendEmail(to, subject, text) {
  const { SMTP_HOST, SMTP_PORT = '465', SMTP_USER, SMTP_PASSWORD, EMAIL_FROM } = process.env;
  if (!emailsOn()) return false;
  transport ??= nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: SMTP_PORT === '465',
    auth: SMTP_USER ? { user: SMTP_USER, pass: (SMTP_PASSWORD || "").replace(/\s+/g, "") } : undefined,
    pool: true
  });
  await transport.sendMail({
    from: { name: 'The Protein Forest', address: EMAIL_FROM || SMTP_USER },
    to: { name: '', address: to },
    subject,
    text
  });
  return true;
}

/** Sends emails without holding up the customer. A failed email never undoes an order. */
function sendAll(emails) {
  for (const [to, subject, lines] of emails) {
    const text = lines.filter((line) => line !== null).join('\n');
    sendEmail(to, subject, text).catch((err) => console.error(`[Email] "${subject}" was not sent:`, err.message));
  }
}

const siteLink = (label, path) => (process.env.SITE_URL ? `${label}: ${process.env.SITE_URL.replace(/\/+$/, '')}${path}` : null);

const itemLines = (items, rupees) =>
  items.map((i) => {
    const options = [i.flavor, i.size].filter((v) => v !== 'Standard').join(', ');
    return `- ${i.quantity} x ${i.name}${options ? ` (${options})` : ''}: ${rupees(i.quantity * i.unitPrice)}`;
  });

const deliverTo = ({ name, phone, address: a }) => [
  'Deliver to:',
  name,
  [a.line1, a.line2, a.city].filter(Boolean).join(', '),
  `${a.state} ${a.pincode}`,
  phone
];

const ownerEmails = async () => (await query('select email from accounts where is_owner')).map((row) => row.email);

/** Tells the customer, each seller and the store owner about a new order. */
export async function emailNewOrder(order, isRepeat = false) {
  if (!emailsOn()) return;
  const { amountDue, groupBySeller, paymentLink, rupees } = await loadCatalog();
  const groups = groupBySeller(order.items);

  const payment = groups.flatMap((items) => {
    const seller = items[0].shopName || 'The Protein Forest';
    const link = paymentLink(order, items);
    const amount = rupees(amountDue(items));
    return link
      ? [`Pay ${seller} ${amount} on WhatsApp:`, link, '']
      : [`${seller} will message you on ${order.phone} to arrange payment of ${amount}.`, ''];
  });
  const emails = [
    [
      order.email,
      isRepeat ? `Your repeat delivery is ready to pay: order ${order.id}` : `We've got your order ${order.id}`,
      [
        `Hi ${order.name},`,
        '',
        isRepeat ? 'It is time for your next subscription delivery.' : 'Thank you for your order.',
        '',
        ...itemLines(order.items, rupees),
        '',
        `Total: ${rupees(amountDue(order.items))}`,
        '',
        ...payment,
        'Your order is sent once payment is confirmed.',
        isRepeat ? 'Not this time? Cancel the order, or the subscription, under My Account.' : null,
        siteLink('My Account', '/account'),
        '',
        'The Protein Forest'
      ]
    ]
  ];

  const owners = await ownerEmails();
  for (const items of groups) {
    const { shopId } = items[0];
    const [shop] = shopId ? await query('select email from shops where id = $1', [shopId]) : [];
    const recipients = shopId ? [shop?.email].filter(Boolean) : owners;
    for (const to of recipients) {
      emails.push([
        to,
        `New order ${order.id}: ${rupees(amountDue(items))}`,
        [
          `You have a new order for ${items[0].shopName || 'The Protein Forest'}.`,
          '',
          ...itemLines(items, rupees),
          '',
          `Amount to receive: ${rupees(amountDue(items))}`,
          '',
          ...deliverTo(order),
          '',
          'The customer has been asked to message you on WhatsApp to pay. Mark the order as paid once the money arrives.',
          siteLink(shopId ? 'My Shop' : 'Owner dashboard', shopId ? '/partner-dashboard' : '/owner')
        ]
      ]);
    }
  }
  // The owner also hears about sellers' orders, to keep an eye on the whole store
  const sellerGroups = groups.filter((items) => items[0].shopId);
  if (sellerGroups.length > 0) {
    for (const to of owners) {
      emails.push([
        to,
        `Seller order ${order.id}: ${rupees(amountDue(sellerGroups.flat()))}`,
        [
          `${order.name} ordered from ${sellerGroups.length === 1 ? 'a seller' : `${sellerGroups.length} sellers`} on your store.`,
          'Each seller is paid on WhatsApp and sends their part themselves. This email is just for your records.',
          '',
          ...sellerGroups.flatMap((items) => [
            `${items[0].shopName}: ${rupees(amountDue(items))}`,
            ...itemLines(items, rupees),
            ''
          ]),
          siteLink('Owner dashboard', '/owner')
        ]
      ]);
    }
  }
  sendAll(emails);
}

const CHANGES = {
  paid: ['Payment received', 'has confirmed your payment and is getting your order ready.'],
  shipped: ['On the way', 'has sent your order.'],
  delivered: ['Delivered', 'has marked your order as delivered. Enjoy!'],
  cancelled: ['Cancelled', 'has cancelled this part of your order. If you already paid, reply to them on WhatsApp about your refund.']
};

/** Tells the customer that one seller's part of their order moved on. */
export async function emailOrderChange(order, shopId, change) {
  if (!emailsOn()) return;
  const { rupees } = await loadCatalog();
  const items = order.items.filter((i) => i.shopId === shopId);
  const [title, sentence] = CHANGES[change];
  sendAll([
    [
      order.email,
      `${title}: order ${order.id}`,
      [
        `Hi ${order.name},`,
        '',
        `${items[0].shopName || 'The Protein Forest'} ${sentence}`,
        '',
        ...itemLines(items, rupees),
        '',
        siteLink('See your order', '/account'),
        '',
        'The Protein Forest'
      ]
    ]
  ]);
}

/** Tells the sellers that the customer cancelled, so nobody packs the order. */
export async function emailCustomerCancelled(order) {
  if (!emailsOn()) return;
  const shopIds = [...new Set(order.items.map((i) => i.shopId))];
  const shops = await query('select id, email from shops where id = any($1)', [shopIds.filter(Boolean)]);
  const recipients = [
    ...(shopIds.includes(null) ? await ownerEmails() : []),
    ...shops.map((shop) => shop.email).filter(Boolean)
  ];
  sendAll(
    recipients.map((to) => [to, `Cancelled: order ${order.id}`, [`${order.name} cancelled order ${order.id}. Please don't send it.`]])
  );
}

/** Tells the store owner that a seller's product is waiting for approval. */
export async function emailReviewWaiting(shopName, productName, isNew) {
  if (!emailsOn()) return;
  sendAll(
    (await ownerEmails()).map((to) => [
      to,
      `Product to review: ${productName}`,
      [
        'Hi,',
        '',
        isNew
          ? `${shopName} has added "${productName}". It goes on the store once you approve it.`
          : `${shopName} has changed "${productName}". Customers keep seeing the previous version until you approve the changes.`,
        '',
        siteLink('Review it in your owner dashboard', '/owner'),
        '',
        'The Protein Forest'
      ]
    ])
  );
}

/** Tells a seller whether their product was approved. */
export async function emailReviewDecision(shopEmail, productName, isApproved, note) {
  if (!emailsOn() || !shopEmail) return;
  sendAll([
    [
      shopEmail,
      isApproved ? `Approved: ${productName} is on the store` : `Changes needed: ${productName}`,
      [
        'Hi,',
        '',
        isApproved
          ? `"${productName}" has been approved and customers can now buy it.`
          : `"${productName}" wasn't approved yet. Here's what to change:`,
        isApproved ? null : '',
        isApproved ? null : note,
        '',
        siteLink('My Shop', '/partner-dashboard'),
        '',
        'The Protein Forest'
      ]
    ]
  ]);
}
