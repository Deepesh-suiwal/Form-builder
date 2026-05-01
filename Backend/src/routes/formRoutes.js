import express from "express";
import {
  createForm,
  deleteForm,
  getFormById,
  getForms,
  getResponseById,
  getResponses,
  updateForm,
} from "../controller/formController.js";

const router = express.Router();

router.post("/create", createForm);
router.get("/get-all", getForms);
router.get("/get/:id", getFormById);
router.get("/get-responses", getResponses);
router.get("/get-response/:id", getResponseById);

router.delete("/delete-form/:id", deleteForm);

router.put("/update-form/:id", updateForm);

export default router;
