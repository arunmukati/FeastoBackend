// const client = require("../config/twilio");

function genrateotp() {
  return Math.floor(100000 + Math.random() * 900000);
}

async function sendotp(phonenumber) {
  const otp = genrateotp();


try {
    // const message = await client.messages.create({
    //   body: `I'm maya send this otp your phone Your verification code is ${otp}. Do not share this code with anyone.`,
    //   from: process.env.TWILIO_PHONE_NUMBER,
    //   to: phonenumber,
    // });
    const text= `OTP sent to ${phonenumber}`;
  return { sid: text, otp };
} catch (error) {
  console.error("Error sending OTP:", error);
  throw error;
}
}

module.exports = { sendotp };