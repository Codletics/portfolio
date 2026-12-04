import emailjs from '@emailjs/browser'

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const REPLY_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_REPLY_TEMPLATE_ID
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

export function isEmailJsConfigured() {
  return Boolean(SERVICE_ID && TEMPLATE_ID && REPLY_TEMPLATE_ID && PUBLIC_KEY)
}

/**
 * Send project inquiry notification to Codletics and confirmation to the customer.
 */
export async function sendProjectInquiry(formElement) {
  if (!isEmailJsConfigured()) {
    throw new Error(
      'Email service is not configured. Set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_REPLY_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY.'
    )
  }

  const formData = new FormData(formElement)
  const inquiry = {
    from_name: formData.get('from_name'),
    from_email: formData.get('from_email'),
    to_email: formData.get('from_email'),
    email: formData.get('from_email'),
    company_name: formData.get('company_name') || 'Not provided',
    project_type: formData.get('project_type'),
    title: formData.get('project_type'),
    message: formData.get('message'),
  }

  // 1. Send notification to Codletics
  await emailjs.send(SERVICE_ID, TEMPLATE_ID, inquiry, {
    publicKey: PUBLIC_KEY,
  })

  // 2. Send confirmation to the customer (non-blocking — admin email already sent)
  try {
    await emailjs.send(SERVICE_ID, REPLY_TEMPLATE_ID, inquiry, {
      publicKey: PUBLIC_KEY,
    })
  } catch (err) {
    console.warn('Customer confirmation email failed:', err)
  }
}
