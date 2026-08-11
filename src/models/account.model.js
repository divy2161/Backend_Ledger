const mongoose = require("mongoose");

const accountSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
    required: [true, "account must be associated with a user"],
  },

  status: {
    enum: {
      values: ["ACTIVE", "FROZEN", "CLOSED"],
      message: "Status can be either Active ,Frozen or closed",
    },
  },

  currency: {
    type: String,
    require: [ture, "Currency is required to create an account"],
    default: "INR",
  },

  timestaps: true,
});

const accountModel = mongoose.model("account", accountSchema);

module.exports = accountModel;
