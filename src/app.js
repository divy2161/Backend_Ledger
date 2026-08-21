const express = require("express");
const cookieParser = require("cookie-parser");

const app = express();

app.get('/', (req, res) => {
  res.send('Welcome to the Ledger API');
});


app.use(express.json());
app.use(cookieParser());

/**
 * -Routes required
 */

const authRoutes = require("./routes/auth.routes");
const accountRouter = require("./routes/account.route");
const transactionRoutes = require("./routes/transaction.route");

/**
 * -Use Routes
 */
app.use("/api/auth", authRoutes);
app.use("/api/accounts", accountRouter);
app.use("/api/transactions", transactionRoutes);

module.exports = app;
