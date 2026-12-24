
import Contact from "../models/Contact.js";

export const createContact = async (req, res) => {
  try {
    let body = req.body;

    // Convert Buffer or string into a JSON object
    if (Buffer.isBuffer(body)) {
      body = body.toString("utf8");
    }

    if (typeof body === "string") {
      body = JSON.parse(body);
    }

    const { name, email, message } = body || {};

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Name, email and message are required.",
      });
    }

    const contact = await Contact.create({
      name,
      email,
      message,
    });

    return res.status(201).json({
      success: true,
      message: "Transmission received successfully.",
      contact,
    });
  } catch (error) {
    console.error("Contact submission error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error. Please try again later.",
    });
  }
};
