const express = require("express");
require("dotenv").config();
const mongoose = require("mongoose");
const userRouter = require("./routes/user");
const expenseRouter = require("./routes/expense");
const totExpenseRouter = require("./routes/TotExpense");
const app = express();
// Middleware
app.use(express.json()); // parse JSON request bodies
app.use((req, res, next) => {
  console.log(req.path, req.method);
  next();
});

// Routes
app.use("/api/users",userRouter);
app.use("/api/expenses", expenseRouter);
app.use("/api/totexpense", totExpenseRouter);
// Connect to MongoDB and start the server
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(process.env.PORT, () => {
      console.log(
        `Connected to DB & Server listening on port`,
        process.env.PORT
      );
    });
  })
  .catch((error) => {
    console.log(error);
  });
