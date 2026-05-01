import Forms from "../models/Form.js";

import Response from "../models/Response.js";

export const createForm = async (req, res) => {
  const form = new Forms(req.body);
  await form.save();
  res.json(form);
};

export const getForms = async (req, res) => {
  const forms = await Forms.find();
  res.json(forms);
};

export const getFormById = async (req, res) => {
  const form = await Forms.findById(req.params.id);
  res.json(form);
};

export const getResponses = async (req, res) => {
  const data = await Response.find();
  res.json(data);
};

export const getResponseById = async (req, res) => {
  const data = await Response.find({ formId: req.params.id });
  res.json(data);
};

export const deleteForm = async (req, res) => {
  try {
    const { id } = req.params;

    // 1️⃣ Check form exist
    const form = await Forms.findById(id);
    if (!form) {
      return res.status(404).json({
        success: false,
        message: "Form not found",
      });
    }

    // 2️⃣ Delete all responses of this form
    await Response.deleteMany({ formId: id });

    // 3️⃣ Delete form
    await Forms.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Form and all related responses deleted permanently",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ✅ Update Form
export const updateForm = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedForm = await Forms.findByIdAndUpdate(
      id,
      {
        title: req.body.title,
        fields: req.body.fields,
        isDeleted: req.body.isDeleted || false, // 🔥 ADD THIS
      },
      {
        new: true, // updated data return karega
        runValidators: true, // schema validation apply karega
      },
    );

    if (!updatedForm) {
      return res.status(404).json({
        success: false,
        message: "Form not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Form updated successfully",
      data: updatedForm,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
