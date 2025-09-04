import React from "react";
import "./StudentManager.css";

function StudentList({ students, onView, onEdit }) {
  return (
    <div className="student-list">
      <h2>Danh sách sinh viên</h2>
      <table className="table">
        <thead>
          <tr>
            <th>#</th>
            <th>Mã sinh viên</th>
            <th>Tên sinh viên</th>
            <th>Tuổi</th>
            <th>Giới tính</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan="6">Không có sinh viên nào</td>
            </tr>
          ) : (
            students.map((s, index) => (
              <tr key={s.id}>
                <td>{index + 1}</td>
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.age}</td>
                <td>{s.gender}</td>
                <td>
                  <button className="view" onClick={() => onView(s)}>Xem</button>
                  <button className="edit" onClick={() => onEdit(s)}>Sửa</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default StudentList;
