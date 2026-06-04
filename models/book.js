const mongoose = require("mongoose");

const bookSchema = mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId
    },
    title: String,
    author: String,
    imageUrl: String,
    year: Number,
    genre: String,
    ratings: [
        {
           userId: mongoose.Schema.Types.ObjectId,
           grade: Number
        }
    ],
    averageRating: Number
});

module.exports = mongoose.model("Book", bookSchema);