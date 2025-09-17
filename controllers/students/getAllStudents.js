const students = []

const getAllStudents = (req, res) => {
  res.json(students);
};

module.exports = { getAllStudents };
