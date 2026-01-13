const express = require("express");
const router = express.Router();


//import controller functions
const {createExpense, updateExpense, deleteExpense, getExpenses} = require("../controllers/ExpenseController");
  
const  requireAuth  = require("../middleware/requireAuth")
router.use(requireAuth)
//routes for expenses

//create expense route
router.post("/", createExpense);

//update expense route
router.patch("/:id", updateExpense);

//delete expense route
router.delete("/:id", deleteExpense);

// get all expenses route

router.get("/", getExpenses);

module.exports = router;
