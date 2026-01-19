const mongoose = require("mongoose");
const Schema = mongoose.Schema;

//total expense schema
const totExpenseSchema = new Schema(
  {
    TotalAmount: {
      type: Number,
      required: true,
      default: 0,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamp: true,
  }
);
module.exports = mongoose.model("TotExpense", totExpenseSchema);