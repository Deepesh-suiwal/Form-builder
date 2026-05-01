import mongoose from "mongoose";

const responseSchema = new mongoose.Schema(
  {
    formId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Form",
      required: true,
    },
    answers: {
      type: Object, // dynamic answers
      required: true,
    },
  },
  { timestamps: true },
);

export default mongoose.model("Response", responseSchema);
