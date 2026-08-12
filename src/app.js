const express = require("express");
const cookieParser = require("cookie-parser");

const app = express();

app.use(express.json());
app.use(cookieParser());

/**
 * -Routes required
 */

const authRoutes = require("./routes/auth.routes");
const accountRouter = require("./routes/account.route");

/**
 * -Use Routes
 */
app.use("/api/auth", authRoutes);
app.use("/api/accounts", accountRouter);


module.exports = app;
