const TotExpense = require("../models/TotExpense");
const mongoose = require("mongoose");

//get total expense

const getTotExpense =async (req, res) => {
    const userId = req.user._id;
    try {
        const totExpense = await TotExpense.findOne({ userId });
        if (!totExpense) {
            return res.status(200).json({ TotalAmount: 0 });
        }
        res.status(200).json(totExpense);
    
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

//create total expense

const TotExpenseCreate = async (req, res) => {
    const { TotalAmount } = req.body;
    const userId = req.user._id;
    
    try {
        const totExpense = await TotExpense.create({
            TotalAmount,
            userId,
        });
        res.status(201).json(totExpense);
    }
    catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// update total expense

const updateTotExpense = async (req, res) => {
    const { id } = req.params;
    const updates = req.body;
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: "not such total expense" });
    }
    const totExpense = await TotExpense.findByIdAndUpdate(id, updates, { new: true });
    
    if (!totExpense) {
        return res.status(404).json({ error: "not such total expense" });
    }   
    res.status(200).json(totExpense);
};

// delete total expense

const deleteTotExpense = async (req, res) => {
    const { id } = req.params;
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: "not such total expense" });
    }

    const totExpense = await TotExpense.findByIdAndDelete(id);
    if (!totExpense) {
        return res.status(404).json({ error: "not such total expense" });
    }

    res.status(200).json(totExpense);
};


module.exports = { getTotExpense, TotExpenseCreate, updateTotExpense, deleteTotExpense };




