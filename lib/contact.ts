import { z } from 'zod'

export const contactSchema = z.object({
  name: z.string().min(2, 'Nama minimal 2 karakter').max(100),
  email: z.string().email('Email tidak valid'),
  subject: z.string().max(150).optional(),
  message: z.string().min(10, 'Pesan minimal 10 karakter').max(2000),
  honeypot: z.string().max(0),
})

export type ContactInput = z.infer<typeof contactSchema>
export type MailtoInput = Pick<ContactInput, 'name' | 'email' | 'message'> & { subject?: string }

export function buildMailto(input: MailtoInput, to: string) {
  const subject = input.subject?.trim() || `Pesan dari ${input.name}`
  const body = `Dari: ${input.name} <${input.email}>\n\n${input.message}`
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
