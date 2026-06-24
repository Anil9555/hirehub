export async function sendEmail(to: string, subject: string, body: string) {
  // In production, replace this stub with a real email provider integration.
  console.info("[EMAIL] Sending message", { to, subject, body });
}
