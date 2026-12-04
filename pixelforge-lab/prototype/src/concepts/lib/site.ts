/**
 * The concept brands are fictional, so they have no WhatsApp number. Their order and booking buttons open
 * WhatsApp's own share sheet with the message written out; the visitor chooses who receives it.
 * (The studio's contact details live in src/data/content.ts.)
 */
export function whatsappShareUrl(message: string) {
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}
