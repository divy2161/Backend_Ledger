const express = require("express");
const authMiddleware = require("../middleware/auth.middleware");
const accountController = require("../controllers/account.controller");

const router = express.Router();

/**
 * -Post /api/accounts/
 * -create a new account
 * -Protected Route
 */
router.post(
  "/",
  authMiddleware.authMiddleware,
  accountController.createAccountController,
);

/**
 * GET /api/accounts/
 * Get all accounts of the logges-in user
 * - Protected Route
 */
router.get(
  "/",
  authMiddleware.authMiddleware,
  accountController.getUserAccountController,
);

/**
 * GET /api/accounts/balance/:accountId
 * Get account balance
 */
router.get(
  "/balance/:accountId",
  authMiddleware.authMiddleware,
  accountController.getAccountBalanceController,
);

module.exports = router;
