import Help from "../models/helpModel.js";

// @desc Send help request
// @route POST /api/help
export const sendHelp = async (req, res) => {
  const { message } = req.body;

  try {
    const help = await Help.create({
      user: req.user._id,
      message
    });

    res.status(201).json(help);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get all help requests (Admin only)
// @route GET /api/help
export const getAllHelp = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Only admin can view help requests" });
    }

    const helpRequests = await Help.find().populate("user", "name email");
    res.json(helpRequests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
