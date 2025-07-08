const mongoose = require("mongoose")

 const otpmobilemodel = new mongoose.Schema({
   mobile: {
     type: String,
     required: true,
   },
   otp: {
     type: String,
     required: true,
   },
   expiresAt: {
     type: Date,
   },
 });

 module.exports = mongoose.model("otpmobile", otpmobilemodel)