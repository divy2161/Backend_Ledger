const accountModel = require("../models/account.model");

async function createAccountController(req, res) {
  const user = req.user;

  const account = await accountModel.create({
    user: user._id,
  });

  res.status(201).json({
    message: "account created successfully",
    account,
  });
}

async function getUserAccountController(req, res) {
  const accounts = await accountModel.find({
    user: user._id,
  });

  res.status(201).json({
    message: "account created successfully",
    accounts,
  });
}

module.exports = { createAccountController, getUserAccountController };
