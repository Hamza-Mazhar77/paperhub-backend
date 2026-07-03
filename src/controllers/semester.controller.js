import { getSemestersByProgram } from "../services/semester.service.js";

export const getSemesters = async (req, res) => {
  try {
    const { programId } = req.params;

    const semesters = await getSemestersByProgram(programId);

    return res.status(200).json({
      success: true,
      message: "Semesters fetched successfully.",
      data: semesters,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};