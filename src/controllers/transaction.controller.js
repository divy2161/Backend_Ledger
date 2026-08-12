const transactionModel = require("../models/transaction.model");
const ledgerModel = require("../models/ledger.model");
const emailServices = require("../services/email.service");

/**
 * 1. Validate request
 * 2. Validate idempotency key
 * 3. Check account status
 * 4. Derive sender balance from ledger
 * 5. Create transaction (PENDING)
 * 6. Create DEBIT ledger entry
 * 7. Create CREDIT ledger entry
 * 8. Mark transaction COMPLETED
 * 9. Commit MongoDB session
 * 10. Send email notification
 */

async function createTransaction(req, res) {
  const { fromAccount, toAccount, amount, idempotency } = req.body;
}

module.exports = createTransaction;
