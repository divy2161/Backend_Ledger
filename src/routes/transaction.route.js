const { Router } = require("express");

const transactionRoutes = Router();
const createTransaction = require("../models/transaction.model");
const transactionController = require("../controllers/transaction.controller");
const authMiddleware = require("../middleware/auth.middleware");
/**
 * -POST /api/transactions/
 *  -create a new txn
 */
transactionRoutes.post(
  "/transaction",
  authMiddleware.authMiddleware,
  createTransaction,
);

/**
 * -POST api/transactions/system/initial-funds
 * -Create initial funds transaction from system user
 */
transactionRoutes.post(
  "/system/initial-funds",
  authMiddleware.authSystemUserMiddleware,
  transactionController.createIntialFundsTransaction,
);

module.exports = transactionRoutes;
