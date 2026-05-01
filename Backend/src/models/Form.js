import mongoose from "mongoose";

const fieldSchema = new mongoose.Schema({
  label: String,
  type: String, // text, dropdown, radio, checkbox
  options: [String],
});

const formSchema = new mongoose.Schema(
  {
    title: String,
    fields: [fieldSchema],
    
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

export default mongoose.model("Forms", formSchema);
