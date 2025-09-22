import Step from "../models/stepModel.js";

// @desc Add job to My Steps
// @route POST /api/steps
export const addStep = async (req, res) => {
  const { jobId } = req.body;

  try {
    const step = await Step.create({
      user: req.user._id,
      job: jobId,
      status: "interested"
    });

    res.status(201).json(step);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get my steps
// @route GET /api/steps
export const getMySteps = async (req, res) => {
  try {
    const steps = await Step.find({ user: req.user._id }).populate("job");
    res.json(steps);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
