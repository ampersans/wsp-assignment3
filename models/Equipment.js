const mongoose = require("mongoose");

const equipmentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Equipment name is required."],
        trim: true,
        maxlength: 100
    },
    category: {
        type: String,
        required: [true, "Category is required."],
        enum: ["Guitar", "Keyboard", "Drums", "Audio", "Other"]
    },
    brand: {
        type: String,
        required: [true, "Brand is required."],
        trim: true,
        maxlength: 80
    },
    description: {
        type: String,
        required: [true, "Description is required."],
        trim: true,
        maxlength: 1000
    },
    dailyRate: {
        type: Number,
        required: [true, "Daily rental rate is required."],
        min: [0, "Daily rate cannot be negative."]
    },
    availability: {
        type: String,
        enum: ["Available", "Rented", "Maintenance"],
        default: "Available"
    }
}, { timestamps: true });

module.exports = mongoose.model("Equipment", equipmentSchema);
