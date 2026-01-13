const Expense = require("../models/Expense");
const mongoose = require("mongoose");

//create expense

const createExpense = async (req, res) => {
  const { title, amount, date, description } = req.body;
  const userId = req.user._id;

  try {
    const expense = await Expense.create({
      title,
      amount,
      date,
      description,
      userId,
    });
    res.status(201).json(expense);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
//get all expenses

const getExpenses = async (req, res) => {
    const userId = req.user._id;
    const expenses = await Expense.find({ userId }).sort({ createdAt: -1 });
    res.status(200).json(expenses);
}


//update expense

const updateExpense = async (req, res) => {
  const { id } = req.params;
  const updates = req.body;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: "not such expense" });
  }

  const expense = await Expense.findByIdAndUpdate(id, updates, { new: true });

  if (!expense) {
    return res.status(404).json({ error: "not such expense" });
  }

  res.status(200).json(expense);
};

//delete expense

const deleteExpense = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: "not such expense" });
  }

  const expense = await Expense.findByIdAndDelete(id);
  if (!expense) {
    return res.status(404).json({ error: "not such expense" });
  }

  res.status(200).json(expense);
};
module.exports = { createExpense, updateExpense, deleteExpense,getExpenses };