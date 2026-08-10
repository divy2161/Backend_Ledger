const userModel = require("../models/user.model");

/**
 * User Registration Controller
 * POST request to /api/auth/register
 */
async function userRegisterController(req, res) {
  const { email, password, name } = req.body;

  const isExists = await userModel.findOne({
    email: email,
  });

  if (isExists) {
    return res.status(422).json({
      message: "Email already exists",
      status: "failed",
    });
  }

  const user = await userModel.create({
    email,
    password,
    name,
  });
}

module.exports = { userRegisterController };
