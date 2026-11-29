const express = require("express");
const { body } = require("express-validator");
const controller = require("../controllers/equipmentController");

const router = express.Router();

// reusable validation rules for create and update
const equipmentValidation = [
    body("name").trim().notEmpty().withMessage("Enter an equipment name."),
    body("category").isIn(["Guitar", "Keyboard", "Drums", "Audio", "Other"])
        .withMessage("Choose a valid category."),
    body("brand").trim().notEmpty().withMessage("Enter a brand."),
    body("description").trim().notEmpty().withMessage("Enter a description."),
    body("dailyRate").isFloat({ min: 0 }).withMessage("Enter a valid non-negative daily rate."),
    body("availability").isIn(["Available", "Rented", "Maintenance"])
        .withMessage("Choose a valid availability status.")
];

router.get("/", controller.getAllEquipment);
router.get("/create", controller.showCreateForm);
router.post("/create", equipmentValidation, controller.createEquipment);
router.get("/:id", controller.getEquipmentById);
router.get("/edit/:id", controller.showEditForm);
router.put("/edit/:id", equipmentValidation, controller.updateEquipment);
router.delete("/delete/:id", controller.deleteEquipment);

module.exports = router;
