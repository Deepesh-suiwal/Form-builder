import express from "express";
const router = express.Router();

import {
  submitForm,
  getAllForms,
  getFormById,
} from "../controller/userFormController.js";

// Submit form
router.post("/submit/:id", submitForm);

// Get all forms
router.get("/get-all", getAllForms);

// Get single form
router.get("/get/:formId", getFormById);

export default router;
