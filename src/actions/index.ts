import { defineAction } from 'astro:actions'
import { CONTACT_EMAIL, RESEND_API_KEY } from 'astro:env/server'
import { z } from 'astro/zod'
import { Resend } from 'resend'

const MAX_SUBJECT_LENGTH = 200
const MAX_MESSAGE_LENGTH = 5000
const MAX_EMAIL_LENGTH = 254 // RFC 5321
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type SendResult = { success: true } | { success: false; error: string }

export const server = {
  sendContactEmail: defineAction({
    input: z.object({
      email: z.string(),
      subject: z.string(),
      message: z.string(),
      phone: z.string(), // honeypot
    }),
    handler: async ({ email, subject, message, phone }): Promise<SendResult> => {
      if (phone.trim()) return { success: true }

      const trimmedEmail = email.trim().toLowerCase()
      const trimmedSubject = subject.trim().slice(0, MAX_SUBJECT_LENGTH)
      const trimmedMessage = message.trim().slice(0, MAX_MESSAGE_LENGTH)

      if (!trimmedEmail || trimmedEmail.length > MAX_EMAIL_LENGTH || !EMAIL_REGEX.test(trimmedEmail)) {
        return { success: false, error: 'Valid email required' }
      }

      if (!trimmedMessage) {
        return { success: false, error: 'Message is required' }
      }

      if (!CONTACT_EMAIL || !RESEND_API_KEY) {
        console.error('Missing CONTACT_EMAIL or RESEND_API_KEY environment variables')
        return { success: false, error: 'Server configuration error' }
      }

      try {
        const resend = new Resend(RESEND_API_KEY)
        const { error } = await resend.emails.send({
          from: 'maxhax.dev <contact@maxhax.dev>',
          to: CONTACT_EMAIL,
          replyTo: trimmedEmail,
          subject: trimmedSubject || 'New message from contact form',
          text: `From: ${trimmedEmail}\n\n${trimmedMessage}`,
        })

        if (error) {
          console.error('Resend error:', error)
          return { success: false, error: 'Failed to send message' }
        }

        return { success: true }
      } catch (err) {
        console.error('Email send error:', err)
        return { success: false, error: 'Failed to send message' }
      }
    },
  }),
}
