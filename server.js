require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const DropdownList = require("./models/DropdownList");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;
const MONGO_URL = process.env.MONGO_URL;


// подключение к MongoDB
mongoose.connect(MONGO_URL)
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.error(err));


// получить все данные
app.get("/lists", async (req, res) => {
    try {
        const items = await DropdownList.find();
        res.json(items);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// получить один элемент
app.get("/lists/:id", async (req, res) => {
    try {
        const item = await DropdownList.findById(req.params.id);
        res.json(item);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// добавить элемент
app.post("/lists", async (req, res) => {
    try {
        const newDropdownList = new DropdownList(req.body);
        const saved = await newDropdownList.save();
        res.json(saved);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// обновить
app.put("/lists/:id", async (req, res) => {
    try {
        const updated = await DropdownList.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json(updated);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// удалить
app.delete("/lists/:id", async (req, res) => {
    try {
        await DropdownList.findByIdAndDelete(req.params.id);
        res.json({ message: "Deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});