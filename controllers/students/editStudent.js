const students = []

const editStudent = (req, res) => {
  const student = students.find(s => s.id === req.params.id);
  if (!student) return res.status(404).json({ message: 'Student not found' });
  const { name, age } = req.body;
  if (name) student.name = name;
  if (age) student.age = age;
  res.json(student);
};

module.exports = { editStudent };
