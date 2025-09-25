
const express = require("express");
const router = express.Router();
const medicalStoreController = require("../controllers/medicalStoreController");

router.post("/", medicalStoreController.addMedicine);
router.get("/", medicalStoreController.getAllMedicines);
router.put("/:id", medicalStoreController.updateMedicine);
router.delete("/:id", medicalStoreController.deleteMedicine);

module.exports = router;

