import College from "../models/college.model.js";

export const createCollegeService = async (name) => {
  const existingCollege = await College.findOne({ name });

  if (existingCollege) {
    throw new Error("College already exists.");
  }

  const college = await College.create({ name });

  return college;
};

export const getAllCollegesService = async () => {
  const colleges = await College.find().sort({ name: 1 });

  return colleges;
};