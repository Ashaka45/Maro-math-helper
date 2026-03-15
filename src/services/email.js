// email.js
// Sends a welcome email to new users via the EmailJS REST API.
// EmailJS lets us send emails from the client without a backend server.
// Keys are stored in .env so they are never hardcoded in source code.

const SERVICE_ID  = process.env.EXPO_PUBLIC_EMAILJS_SERVICE_ID;  // your EmailJS email service
const TEMPLATE_ID = process.env.EXPO_PUBLIC_EMAILJS_TEMPLATE_ID; // the email template you designed
const PUBLIC_KEY  = process.env.EXPO_PUBLIC_EMAILJS_PUBLIC_KEY;  // your EmailJS account public key

export async function sendWelcomeEmail(name, toEmail) {
  // Silently skip if the EmailJS credentials haven't been configured yet
  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) return;

  try {
    // POST to the EmailJS v1 send endpoint with the template variables
    await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: SERVICE_ID,
        template_id: TEMPLATE_ID,
        user_id: PUBLIC_KEY,
        template_params: {
          to_name: name,       // maps to {{to_name}} in your EmailJS template
          to_email: toEmail,   // maps to {{to_email}} — the recipient address
          app_name: 'Maro-Math Helper', // maps to {{app_name}} in the template
        },
      }),
    });
  } catch {
    // Swallow errors — a failed welcome email should never block account creation
  }
}
