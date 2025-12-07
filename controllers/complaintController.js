import Complaint from "../models/Complaint.model.js";

export const createComplaint = async (req, res) => {
  try {
    const { category, title, description } = req.body;

    const newComplaint = await Complaint.create({
      userId: req.user.userId,
      category,
      title,
      description
    });

    res.status(201).json({ message: "Complaint submitted", complaint: newComplaint });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getUserComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({ userId: req.user.userId }).sort({ date: -1 });
    res.json(complaints);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find().sort({ date: -1 });
    res.json(complaints);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const resolveComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) return res.status(404).json({ message: "Complaint not found" });

    complaint.status = "Resolved";
    await complaint.save();

    res.json({ message: "Complaint resolved", complaint });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
