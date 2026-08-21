const express = require("express");
const authController = require("../controllers/auth.controller");
const router = express.Router();

/* Post request to /api/auth/register */
router.post("/register", authController.userRegisterController);

/* Post request to /api/auth/login */
router.post("/login", authController.userLoginController);

/* Post request to /api/auth/logout */
router.post("/logout", authController.userLogoutController);

module.exports = router;
