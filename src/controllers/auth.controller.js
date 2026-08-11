const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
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

  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
    expiresIn: "3days",
  });

  res.cookie("token", token);

  res.status(201).json({
    user: {
      _id: user._id,f
      email: user.email,
      name: user.name,
    },
    token,
  });
}

async function userLoginController(req, res) {
  const { email, password, name } = req.body;

  const isExists = await userModel.findOne({
    email: email,
  });

  if (!isExists) {
    return res.status(422).json({
      message: "pls sign up first",
      status: "failed",
    });
  }

  
}

module.exports = { userRegisterController };
