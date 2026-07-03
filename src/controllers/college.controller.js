import {
  createCollegeService,
  getAllCollegesService,
} from "../services/college.services.js";

export const createCollege = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: "College name is required.",
      });
    }

    const college = await createCollegeService(name);

    return res.status(201).json({
      success: true,
      message: "College created successfully.",
      data: college,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAllColleges = async (req, res) => {
  try {
    const colleges = await getAllCollegesService();

    return res.status(200).json({
      success: true,
      message: "Colleges fetched successfully.",
      data: colleges,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};