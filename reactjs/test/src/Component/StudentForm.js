import React, { useState, useEffect } from "react";
import "./StudentManager.css";

function StudentForm({ addStudent, updateStudent, selectedStudent, isEditing }) {
  const [student, setStudent] = useState({
    id: "",
    name: "",
    age: "",
    gender: "Nam",
    birthday: "",
    place: "",
    address: ""
  });

  // Nếu chọn sinh viên → load vào form
  useEffect(() => {
    if (selectedStudent) {
      setStudent(selectedStudent);
    }
  }, [selectedStudent]);

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) {
      updateStudent(student);
    } else {
      addStudent(student);
    }
    setStudent({ id: "", name: "", age: "", gender: "Nam", birthday: "", place: "", address: "" });
  };

  return (
    <div className="student-form">
      <h2>{isEditing ? "Sửa thông tin sinh viên" : selectedStudent ? "Xem thông tin sinh viên" : "Thêm thông tin sinh viên"}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Mã sinh viên</label>
          <input
            type="text"
            name="id"
            value={student.id}
            onChange={handleChange}
            required
            disabled={isEditing} // khi sửa thì khóa ID
          />
        </div>

        <div className="form-group">
          <label>Tên sinh viên</label>
          <input
            type="text"
            name="name"
            value={student.name}
            onChange={handleChange}
            disabled={!isEditing && selectedStudent} // nếu chỉ Xem thì khóa
            required
          />
        </div>

        <div className="form-group">
          <label>Tuổi</label>
          <input
            type="number"
            name="age"
            value={student.age}
            onChange={handleChange}
            disabled={!isEditing && selectedStudent}
          />
        </div>

        <div className="form-group">
          <label>Giới tính</label>
          <select
            name="gender"
            value={student.gender}
            onChange={handleChange}
            disabled={!isEditing && selectedStudent}
          >
            <option value="Nam">Nam</option>
            <option value="Nữ">Nữ</option>
          </select>
        </div>

        <div className="form-group">
          <label>Ngày sinh</label>
          <input
            type="date"
            name="birthday"
            value={student.birthday}
            onChange={handleChange}
            disabled={!isEditing && selectedStudent}
          />
        </div>

        <div className="form-group">
          <label>Nơi sinh</label>
          <input
            type="text"
            name="place"
            value={student.place}
            onChange={handleChange}
            disabled={!isEditing && selectedStudent}
          />
        </div>

        <div className="form-group">
          <label>Địa chỉ</label>
          <textarea
            name="address"
            value={student.address}
            onChange={handleChange}
            disabled={!isEditing && selectedStudent}
          />
        </div>

        {isEditing ? (
          <button type="submit" className="create">Cập nhật</button>
        ) : !selectedStudent ? (
          <button type="submit" className="create">Create</button>
        ) : null}
      </form>
    </div>
  );
}

export default StudentForm;
