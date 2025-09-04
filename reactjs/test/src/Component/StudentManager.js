import React, { useState } from "react";
import StudentList from "./StudentList";
import StudentForm from "./StudentForm";
import "./StudentManager.css";

function StudentManager() {
  const [students, setStudents] = useState([
    { id: "SV001", name: "Nguyễn Văn A", age: 20, gender: "Nam" },
    { id: "SV002", name: "Nguyễn Văn B", age: 21, gender: "Nam" },
  ]);

  const [selectedStudent, setSelectedStudent] = useState(null); // Sinh viên đang xem/sửa
  const [isEditing, setIsEditing] = useState(false); // Chế độ sửa hay chỉ xem

  // Thêm sinh viên mới
  const addStudent = (student) => {
    setStudents([...students, student]);
  };

  // Cập nhật sinh viên sau khi sửa
  const updateStudent = (updatedStudent) => {
    setStudents(
      students.map((s) => (s.id === updatedStudent.id ? updatedStudent : s))
    );
    setSelectedStudent(null);
    setIsEditing(false);
  };

  // Xem sinh viên
  const viewStudent = (student) => {
    setSelectedStudent(student);
    setIsEditing(false);
  };

  // Sửa sinh viên
  const editStudent = (student) => {
    setSelectedStudent(student);
    setIsEditing(true);
  };

  return (
    <div className="container">
      <StudentList students={students} onView={viewStudent} onEdit={editStudent} />
      <StudentForm
        addStudent={addStudent}
        updateStudent={updateStudent}
        selectedStudent={selectedStudent}
        isEditing={isEditing}
      />
    </div>
  );
}

export default StudentManager;
