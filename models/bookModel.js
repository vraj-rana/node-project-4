const mongoose = require("mongoose");

const bookStoreSchema = mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    author: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    description: {
        type: String,
        required: true
    }
})

const BookStore = mongoose.model("books", bookStoreSchema);

module.exports = BookStore;
