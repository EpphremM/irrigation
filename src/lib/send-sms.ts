
export async function sendSmsRecommendation(phoneNumber: string, message: string) {
  const accountSid = process.env.TWILIO_ACCOUNT_SID
  const authToken = process.env.TWILIO_AUTH_TOKEN
  const messagingServiceSid = process.env.TWILIO_MESSAGING_SERVICE_SID

  if (!accountSid || !authToken || !messagingServiceSid) {
    console.error("Twilio environment variables are not set.")
    return { success: false, error: "Twilio configuration missing." }
  }

  const client = require('twilio')(accountSid, authToken);

  try {
    await client.messages.create({
      body: message,
      messagingServiceSid: messagingServiceSid,
      to: phoneNumber,
    })
    console.log(`SMS sent successfully to ${phoneNumber}: "${message}"`)
    return { success: true }
  } catch (error: any) {
    console.error(`Error sending SMS to ${phoneNumber}:`, error)
    return { success: false, error: error.message }
  }
}
