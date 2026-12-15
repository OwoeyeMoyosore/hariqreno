import { useEffect, useState } from 'react'
import { BRAND } from './data/site'
import { SERVICES } from './data/services'

export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${BRAND}` : BRAND
  }, [title])
}

export type Mode = 'quote' | 'appointment'

export interface FormValues {
  mode: Mode
  service: string
  name: string
  phone: string
  date: string
  address: string
  details: string
}

export function useFormValues(initial?: Partial<FormValues>) {
  return useState<FormValues>({
    mode: 'quote',
    service: SERVICES[0].formValue,
    name: '',
    phone: '',
    date: '',
    address: '',
    details: '',
    ...initial,
  })
}

const WALL_LINE = /^Wall color: .*$/m

/** Replace or add the "Wall color: X" line in a details string. */
export function withWallColor(details: string, name: string): string {
  const line = `Wall color: ${name}`
  if (WALL_LINE.test(details)) return details.replace(WALL_LINE, line)
  return details ? `${details}\n${line}` : line
}

export function scrollToForm() {
  const el = document.getElementById('quote-form')
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  el.focus({ preventScroll: true })
}
