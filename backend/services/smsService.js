const twilio = require('twilio');

const client = new twilio(
  process.env.TWILIO_SID,
  process.env.TWILIO_AUTH_TOKEN
);

async function sendSMS(to, body) {
  try {
    const message = await client.messages.create({
      body,
      from: process.env.TWILIO_PHONE,
      to
    });
    console.log('SMS sent:', message.sid);
    return message.sid;
  } catch (error) {
    console.error('SMS Error:', error);
    return null;
  }
}

module.exports = { sendSMS };
