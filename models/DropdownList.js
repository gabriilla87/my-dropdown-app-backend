const mongoose = require("mongoose");

// Схема одного элемента внутри listItemsData
const ListItemSchema = new mongoose.Schema({
    listItemTitle: {
        type: String,
        required: true,
    },
    content: {
        type: String,
        required: true,
    },
    type: {
        type: String,
        required: true,
        enum: ["link", "text"], // можно ограничить типы
    },
});

// Основная схема
const ListSchema = new mongoose.Schema({
    listTitle: {
        type: String,
        required: true,
    },
    listItemsData: [ListItemSchema], // массив вложенных объектов
});

module.exports = mongoose.model("DropdownList", ListSchema, "dropdown-app-data");