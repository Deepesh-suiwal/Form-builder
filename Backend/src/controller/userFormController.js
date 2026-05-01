import Response from "../models/Response.js";
import Form from "../models/Form.js";

// ✅ Submit Form
export const submitForm = async (req, res) => {
  try {
    const { answers } = req.body;
    const { id } = req.params;

    const response = new Response({
      formId: id,
      answers,
    });

    await response.save();

    res.status(201).json({
      message: "Form submitted successfully",
      data: response,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get All Forms
export const getAllForms = async (req, res) => {
  try {
    const forms = await Form.find({ isDeleted: { $ne: true } });
    res.json(forms);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get Single Form
export const getFormById = async (req, res) => {
  try {
    const form = await Form.findById({
      _id: req.params.formId,
      isDeleted: { $ne: true },
    });
    if (!form) return res.status(404).json({ message: "Form not found" });

    res.json(form); // 👈 object return
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
