import {
  createProgramService,
  getAllProgramsService,
} from "../services/program.services.js";

export const createProgram = async (req, res) => {
  try {
    const { name, college } = req.body;

    if (!name || !college) {
      return res.status(400).json({
        success: false,
        message: "Name and College are required.",
      });
    }

    const program = await createProgramService({ name, college });

    return res.status(201).json({
      success: true,
      message: "Program created successfully.",
      data: program,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAllPrograms = async (req, res) => {
  try {
    const programs = await getAllProgramsService();

    return res.status(200).json({
      success: true,
      message: "Programs fetched successfully.",
      data: programs,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};