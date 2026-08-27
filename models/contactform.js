import mongoose from "mongoose";

const contactFromSchema = new mongoose.Schema({
  firstname: {
    type: String,
    required: true,
    trim: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
  },

  complain: {
    type: String,
    required: true,
  },
});

const Contactform = mongoose.model("ContactForm", contactFromSchema);

export default Contactform;
