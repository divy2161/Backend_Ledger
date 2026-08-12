const { Router } = require("express");

const transactionRoutes = Router();

/**
 * -POST /api/transactions/
 *  -create a new txn
 */
transactionRoutes.post("/");

module.exports = transactionRoutes;
