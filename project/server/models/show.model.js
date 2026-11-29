const mongoose = require('mongoose');

const ShowSchema  = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    date: {
        type: Date,
        required: true,
    },
    time: {
        type: String,
        required: true
    },
    totalSeats: {
        type: Number,
        required: true,
    },
    ticketPrice: {
        type: String,
        required: true,
    },
    bookedSeats: {
        type: Array,
        default: []
    },
    movie: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'movies',
        required: true
    },
    theatre: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'theatre',
        required: true
    }


}, {timestamps: true})

const Show = mongoose.model('show', ShowSchema);

module.exports = Show;