import { useState } from 'react'
import Header from './Header'
import Footer from './Footer'
import Student from './Student'
import Button from './Button'
import './App.css'

function App() {
  const [Students, setStudents] = useState([
    { id: '2026001', name: 'Juan', course: 'BSIT' },
    { id: '2026002', name: 'Pedro', course: 'BSIT' },
  ])
  function addStudent() {
    const newStudent = {
      id: '2026003',
      name: 'New Student',
      course: 'BSIT'
    };
    setStudents([...Students, newStudent]);
  }

  return (
    <div className="app">
      <Header />

      <div className="content">
        <h2>Students Enrolled: {Students.length}</h2>
        <Button label="Add Student" onClick={addStudent} />

        <div className="student-list">
          {Students.map((student) => (
            <Student
              key={student.id}
              name={student.name}
              id={Number(student.id)}
              course={student.course}
            />
          ))}
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default App
