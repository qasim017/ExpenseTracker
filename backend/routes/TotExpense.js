const express = require("express");
const router = express.Router();

//import TotExpense controller functions
const { getTotExpense, TotExpenseCreate, updateTotExpense,deleteTotExpense } = require("../controllers/TotExpenseController");

const requireAuth = require("../middleware/requireAuth");
router.use(requireAuth);

//route to get total expense
router.get("/", getTotExpense);

//route to create total expense
router.post("/", TotExpenseCreate);

//route to update total expense
router.patch("/:id", updateTotExpense); 

//route to delete total expense
router.delete("/:id", deleteTotExpense);



module.exports = router;