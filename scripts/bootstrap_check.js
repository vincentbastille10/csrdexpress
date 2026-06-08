
console.log("Bootstrap Check - Running");
// Check environment variables
console.log("DATABASE_URL:", process.env.DATABASE_URL);
console.log("NEXTAUTH_URL:", process.env.NEXTAUTH_URL);
console.log("NEXTAUTH_URL_REVALIDATE_INTERVAL:", process.env.NEXTAUTH_URL_REVALIDATE_INTERVAL);
console.log("RESEND_API_KEY:", process.env.RESEND_API_KEY);
console.log("BREVO_API_KEY:", process.env.BREVO_API_KEY);
console.log("SMTP_HOST:", process.env.SMTP_HOST);
console.log("SMTP_PORT:", process.env.SMTP_PORT);
console.log("SMTP_USER:", process.env.SMTP_USER);
console.log("SMTP_PASS:", process.env.SMTP_PASS);
console.log("CONTACT_TO_EMAIL:", process.env.CONTACT_TO_EMAIL);
console.log("RESEND_API_KEY:", process.env.RESEND_API_KEY);
// Validate required environment variables
if (!process.env.DATABASE_URL) {
  console.error("Error: DATABASE_URL is not set.");
}
if (!process.env.NEXTAUTH_URL) {
  console.error("Error: NEXTAUTH_URL is not set.");
}
// Add more checks as needed.
console.log("Bootstrap Check - Complete");
