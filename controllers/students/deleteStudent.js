const students = []

const deleteStudent = (req, res) => {
  const studentsFiltered = students.filter(s => s.id !== req.params.id);
  if (studentsFiltered.length === students.length)
    return res.status(404).json({ message: 'Student not found' });

  const removed = students.find(s => s.id === req.params.id);
  students.length = 0;
  students.push(...studentsFiltered);
  res.json({ message: 'Student deleted', student: removed });
};

module.exports = { deleteStudent };
