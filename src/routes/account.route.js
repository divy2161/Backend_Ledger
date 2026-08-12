const express = require("express");
const authMiddleware = require("../middleware/auth.middleware");

const router = express.Router();

/**
 * -Post /api/accounts/
 * -create a new account
 * -Protected Route
 */

router.post("/", authMiddleware.authMiddleware);

module.exports = router;
