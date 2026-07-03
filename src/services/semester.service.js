import Semester from "../models/semester.model.js";

export const createDefaultSemesters = async (programId) => {
  const semesters = [];

  for (let i = 1; i <= 8; i++) {
    semesters.push({
      name: `Semester ${i}`,
      order: i,
      program: programId,
    });
  }

  await Semester.insertMany(semesters);
};

export const getSemestersByProgram = async (programId) => {
  return await Semester.find({ program: programId }).sort({ order: 1 });
};