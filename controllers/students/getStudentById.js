const students = []

const getStudentById = (req, res) => {
  const student = students.find(s => s.id === req.params.id);
  if (!student) return res.status(404).json({ message: 'Student not found' });
  res.json(student);
};

module.exports = { getStudentById };
