import {
  createSubject,
  getSubjectsBySemester,
} from "../services/subject.service.js";

export const createSubjectController = async (req, res) => {
  try {
    const { name, code, semester, program } = req.body;

    if (!name || !code || !semester || !program) {
      return res.status(400).json({
        success: false,
        message: "All fields are required.",
      });
    }

    const subject = await createSubject({
      name,
      code,
      semester,
      program,
    });

    return res.status(201).json({
      success: true,
      message: "Subject created successfully.",
      data: subject,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getSubjectsController = async (req, res) => {
  try {
    const { semesterId } = req.params;

    const subjects = await getSubjectsBySemester(semesterId);

    return res.status(200).json({
      success: true,
      message: "Subjects fetched successfully.",
      data: subjects,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};