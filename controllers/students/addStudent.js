const students = []

const addStudent = (req, res) => {
  const { name, age } = req.body;
  const id = (students.length + 1).toString();
  const student = { id, name, age };
  store.students.push(student);
  res.json(student);
};

module.exports = { addStudent };
