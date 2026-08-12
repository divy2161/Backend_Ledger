const { Router } = require("express");

const transactionRoutes = Router();
const createTransaction = require("../models/transaction.model");
const { authMiddleware } = require("../middleware/auth.middleware");
/**
 * -POST /api/transactions/
 *  -create a new txn
 */
transactionRoutes.post("/transaction", authMiddleware, createTransaction);

module.exports = transactionRoutes;
