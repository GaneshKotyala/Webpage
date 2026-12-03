/**
 * Business configuration. Set these before going live.
 * whatsappNumber: digits only with country code, e.g. '919876543210'. Leave empty to fall back to email.
 */
export const SITE = {
  name: 'PixelForge',
  email: 'hello@pixelforge.studio',
  whatsappNumber: '',
  location: 'Working with businesses remotely and on site',
} as const;

export const hasWhatsApp = SITE.whatsappNumber.replace(/\D/g, '').length >= 8;

/** URL that delivers a message to the studio: WhatsApp when configured, otherwise email. */
export function studioContactUrl(message: string, subject = 'Project enquiry') {
  if (hasWhatsApp) return `https://wa.me/${SITE.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
}

/** Opens WhatsApp's share sheet with a pre-written message (used by the fictional demo brands). */
export function whatsappShareUrl(message: string) {
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}
