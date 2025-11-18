// email

const sgmail = require("../config/sendgrid");

const sendEmail = async ({ to, subject, text, html }) => {
  const msg = {
    to,
    from: process.env.SENDER_EMAIL,
    subject,
    text,
    html,
  };
 return sgmail.send(msg)
}; 

module.exports = { sendEmail };
