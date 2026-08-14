const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
  {
    fromAccount: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "account",
      required: [true, "txn must be associated with a from account"],
      index: true,
    },

    toAccount: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "account",
      required: [true, "txn must be associated with a to account"],
      index: true,
    },

    status: {
      type: String,
      enum: {
        values: ["PENDING", "COMPLETED", "FAILED", "REVERSED"],
        message: "Stauts can be either PENDING,COMPLETED,FAILED or REVERSED ",
      },
      default: "PENDING",
    },

    amount: {
      type: Number,
      required: [true, "amount is required for creating a txn"],
      min: [0, "amount can't be negative"],
    },

    idempotencyKey: {
      type: String,
      required: [true, "idempotency Key is required for a creating a txn"],
      index: true,
      unique: true,
    },
  },

  {
    timestamps: true,
  },
);

const transactionModel = mongoose.model("transaction", transactionSchema);

module.exports = transactionModel;
