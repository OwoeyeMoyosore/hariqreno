import type { AnchorHTMLAttributes } from 'react'
import { chatHref } from '../lib'

interface Props extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  text?: string
}

/**
 * The single place every WhatsApp / chat link is built.
 * To use a chatbot later, replace this component (or set VITE_CHAT_LINK).
 */
export default function ChatLink({ text, children, ...rest }: Props) {
  return (
    <a href={chatHref(text)} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
    </a>
  )
}
