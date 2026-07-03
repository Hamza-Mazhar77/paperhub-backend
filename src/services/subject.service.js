import Subject from "../models/subject.model.js";

export const createSubject = async ({
  name,
  code,
  semester,
  program,
}) => {
  // Check duplicate subject code in same program
  const existingSubject = await Subject.findOne({
    code,
    program,
  });

  if (existingSubject) {
    throw new Error("Subject code already exists in this program.");
  }

  const subject = await Subject.create({
    name,
    code,
    semester,
    program,
  });

  return subject;
};

export const getSubjectsBySemester = async (semesterId) => {
  return await Subject.find({
    semester: semesterId,
  }).sort({
    name: 1,
  });
};