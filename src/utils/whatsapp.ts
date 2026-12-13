/**
 * Tidies a phone number into the form +919876543210. Ten-digit numbers are taken as Indian.
 * Returns '' when it isn't a usable number.
 */
export function toWhatsApp(input: string): string {
  const text = input.trim();
  if (!/^\+?[\d\s()-]+$/.test(text)) return '';
  const digits = text.replace(/\D/g, '');
  if (text.startsWith('+')) return /^[1-9]\d{7,14}$/.test(digits) ? `+${digits}` : '';
  const local = digits.replace(/^(?:0|91)(?=\d{10}$)/, '');
  return /^[6-9]\d{9}$/.test(local) ? `+91${local}` : '';
}

/** A link that opens a WhatsApp chat with the message already typed. */
export const whatsAppLink = (number: string, message: string) =>
  `https://wa.me/${number.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
