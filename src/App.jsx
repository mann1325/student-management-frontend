
import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios'

function App() {
  const [students, setStudents] = useState([])

  const [id, setId] = useState('')
  const [name, setName] = useState('')
  const [course, setCourse] = useState('')
  const [editId, setEditId] = useState(null)

  // Fetch all students
  async function fetchAllstudents() {
    const response = await axios.get('http://127.0.0.1:8000/students/')
    setStudents(response.data)
  }

  useEffect(() => {
    const loadStudents = async () => {
        await fetchAllstudents();
    };

    loadStudents();
}, []);

  // Edit student
  function editStudent(student) {
    setId(student.id)
    setName(student.name)
    setCourse(student.course)
    setEditId(student.id)
  }

  // Submit student
  async function handleSubmit(e) {
    e.preventDefault()

    try {
      if (editId !== null) {
        await axios.put(`http://127.0.0.1:8000/students/${editId}`, {
          id: Number(id),
          name: name,
          course: course
        })

        alert('Student Updated Successfully!')
        setEditId(null)

      } else {
        await axios.post('http://127.0.0.1:8000/students/', {
          id: Number(id),
          name: name,
          course: course
        })

        alert('Student Added Successfully!')
      }

      setId('')
      setName('')
      setCourse('')

      fetchAllstudents()

    } catch (error) {
      alert(error.response?.data?.detail || 'Something went wrong')
    }
  }

  return (
    <div className='container'>
      <h1>Student Management System</h1>

      <form className='student-form' onSubmit={handleSubmit}>
        <input
          type="number"
          placeholder='ID'
          value={id}
          onChange={(e) => setId(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder='Name'
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder='Course'
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          required
        />

        <button type="submit">
          {editId !== null ? 'Update' : 'Submit'}
        </button>
      </form>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Course</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.course}</td>

              <td>
                <button type="button" className='edit-btn' onClick={() => editStudent(student)}>
                  Edit
                </button>
              </td>

              <td>
                <button type="button"className='delete-btn'>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default App
