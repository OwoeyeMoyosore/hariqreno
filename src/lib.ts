import { CHAT_LINK, WHATSAPP_NUMBER } from './data/site'

/** Build the chat link. Uses CHAT_LINK if set, otherwise wa.me. */
export function chatHref(text?: string): string {
  if (CHAT_LINK) {
    if (!text) return CHAT_LINK
    return CHAT_LINK + (CHAT_LINK.includes('?') ? '&' : '?') + 'text=' + encodeURIComponent(text)
  }
  const number = WHATSAPP_NUMBER.replace(/[^\d]/g, '')
  const base = `https://wa.me/${number}`
  return text ? `${base}?text=${encodeURIComponent(text)}` : base
}

export const telHref = (phone: string) => 'tel:' + phone.replace(/[^\d+]/g, '')
