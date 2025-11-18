const sgamil  = require("@sendgrid/mail")
require("dotenv").config()


sgamil.setApiKey(process.env.SENDGRID_API_KEY);

module.exports = sgamil