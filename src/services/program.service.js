import Program from "../models/program.model.js";
import { createDefaultSemesters } from "./semester.service.js";

export const createProgramService = async (data) => {
  const { name, college } = data;

  const exists = await Program.findOne({ name, college });

  if (exists) {
    throw new Error("Program already exists for this college.");
  }

  const program = await Program.create({ name, college });
  
  await createDefaultSemesters(program._id);

  return program;
};

export const getAllProgramsService = async () => {
  return await Program.find().populate("college").sort({ name: 1 });
};