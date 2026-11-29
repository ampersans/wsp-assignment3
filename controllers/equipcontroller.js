const { validationResult } = require("express-validator");
const mongoose = require("mongoose");
const Equipment = require("../models/Equipment");

// shows all equipment in the public directory
exports.getAllEquipment = async (req, res, next) => {
    try {
        const equipment = await Equipment.find().sort({ name: 1 });
        res.render("equipment/index", {
            title: "Equipment",
            equipment,
            message: req.query.message || ""
        });
    } catch (error) {
        next(error);
    }
};

// shows adding item form
exports.showCreateForm = (req, res) => {
    res.render("equipment/create", {
        title: "Add Equipment",
        errors: [],
        formData: {}
    });
};

//saves a new item after validating
exports.createEquipment = async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).render("equipment/create", {
            title: "Add Equipment",
            errors: errors.array(),
            formData: req.body
        });
    }

    try {
        await Equipment.create({
            name: req.body.name,
            category: req.body.category,
            brand: req.body.brand,
            description: req.body.description,
            dailyRate: Number(req.body.dailyRate),
            availability: req.body.availability
        });
        res.redirect("/equipment?message=Equipment%20added%20successfully");
    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).render("equipment/create", {
                title: "Add Equipment",
                errors: Object.values(error.errors).map(item => ({ msg: item.message })),
                formData: req.body
            });
        }
        next(error);
    }
};

// show one equipment record
exports.getEquipmentById = async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(404).render("404", { title: "Not Found" });
        }
        const item = await Equipment.findById(req.params.id);
        if (!item) return res.status(404).render("404", { title: "Not Found" });
        res.render("equipment/details", { title: item.name, item });
    } catch (error) {
        next(error);
    }
};

// loads record into edit
exports.showEditForm = async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(404).render("404", { title: "Not Found" });
        }
        const item = await Equipment.findById(req.params.id);
        if (!item) return res.status(404).render("404", { title: "Not Found" });
        res.render("equipment/edit", {
            title: "Edit Equipment",
            item,
            errors: []
        });
    } catch (error) {
        next(error);
    }
};

// updates a record
exports.updateEquipment = async (req, res, next) => {
    const errors = validationResult(req);
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(404).render("404", { title: "Not Found" });
        }
        const item = await Equipment.findById(req.params.id);
        if (!item) return res.status(404).render("404", { title: "Not Found" });

        if (!errors.isEmpty()) {
            return res.status(400).render("equipment/edit", {
                title: "Edit Equipment",
                item: { ...item.toObject(), ...req.body },
                errors: errors.array()
            });
        }

        item.name = req.body.name;
        item.category = req.body.category;
        item.brand = req.body.brand;
        item.description = req.body.description;
        item.dailyRate = Number(req.body.dailyRate);
        item.availability = req.body.availability;
        await item.save();

        res.redirect("/equipment?message=Equipment%20updated%20successfully");
    } catch (error) {
        next(error);
    }
};

// Delete an item. The EJS form asks for browser confirmation first.
exports.deleteEquipment = async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(404).render("404", { title: "Not Found" });
        }
        const item = await Equipment.findByIdAndDelete(req.params.id);
        if (!item) return res.status(404).render("404", { title: "Not Found" });
        res.redirect("/equipment?message=Equipment%20deleted%20successfully");
    } catch (error) {
        next(error);
    }
};
