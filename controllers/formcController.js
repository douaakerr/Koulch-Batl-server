import Contactform from "../models/contactform.js";
// CREATE
export const createContact = async (req, res) => {
  try {
    const { firstname, email, complain } = req.body;

    const contact = await Contactform.create({
      firstname,
      email,
      complain,
    });

    res.status(201).json({
      message: "Contact created successfully",
      contact,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error creating contact",
      error: error.message,
    });
  }
};

// GET ALL
export const getContacts = async (req, res) => {
  try {
    const contacts = await Contactform.find();

    res.status(200).json(contacts);
  } catch (error) {
    res.status(500).json({
      message: "Error getting contacts",
      error: error.message,
    });
  }
};

// GET ONE
export const getContact = async (req, res) => {
  try {
    const contact = await Contactform.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({
        message: "Contact not found",
      });
    }

    res.status(200).json(contact);
  } catch (error) {
    res.status(500).json({
      message: "Error getting contact",
      error: error.message,
    });
  }
};

// UPDATE
export const updateContact = async (req, res) => {
  try {
    const contact = await Contactform.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      },
    );

    if (!contact) {
      return res.status(404).json({
        message: "Contact not found",
      });
    }

    res.status(200).json({
      message: "Contact updated successfully",
      contact,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating contact",
      error: error.message,
    });
  }
};

// DELETE
export const deleteContact = async (req, res) => {
  try {
    const contact = await Contactform.findByIdAndDelete(req.params.id);

    if (!contact) {
      return res.status(404).json({
        message: "Contact not found",
      });
    }

    res.status(200).json({
      message: "Contact deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting contact",
      error: error.message,
    });
  }
};
