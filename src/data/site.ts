// Edit these values (or set them in .env) before launch.
const env = import.meta.env

export const PHONE: string = env.VITE_PHONE || '(647) 561-8260'
export const WHATSAPP_NUMBER: string = env.VITE_WHATSAPP_NUMBER || '16475618260'
// Later: a WhatsApp chat link or a chatbot integration URL.
export const CHAT_LINK: string = env.VITE_CHAT_LINK || ''
export const SERVICE_AREA: string = env.VITE_SERVICE_AREA || 'Toronto & GTA'

export const BRAND = 'HariqReno'
export const TAGLINE = 'Home renovation, installation and emergency damage restoration'

// export const PHOTO_CREDIT =
//   'Photos from Unsplash by Brian Wangenheim, Theme Photos, Alex Cooper, Clay Banks, Bailey Alexander, Franco Debartolo, Sleepline and Brett Jordan'

export interface Paint {
  name: string
  color: string
}

export const PAINTS: Paint[] = [
  { name: 'Sky', color: '#c4d9e4' },
  { name: 'Sage', color: '#bccbb2' },
  { name: 'Clay', color: '#dcb49b' },
  { name: 'Butter', color: '#ecd99c' },
  { name: 'Plaster', color: '#e8dfd2' },
  { name: 'Harbor', color: '#6f879f' },
]

export const WALL_PATH =
  'M367 179 L500 160 L742 149 L742 369 L586 354 L583.3 350.0 L582.5 340.8 L569.2 337.5 L551.7 338.3 L554.7 330.0 L555.0 310.8 L553.3 305.0 L547.5 303.7 L545.3 301.0 L510.0 301.3 L481.7 300.3 L479.2 298.0 L449.2 296.2 L446.7 295.0 L429.2 295.3 L406 295.3 L406 323.5 L403.3 323.7 L391.7 323.7 L381.7 323.0 L367.5 322.5Z M406 213 L456 213 L456 296 L406 296Z M551.5 184.5 L701.5 173 L701 318 L553 309Z'
