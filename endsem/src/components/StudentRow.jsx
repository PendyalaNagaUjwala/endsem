import React from "react";

const StudentRow = ({ name, markAttendance }) => {
  return (
    <tr>
      <td>{name}</td>
      <td>
        <button
          className="present"
          onClick={() => markAttendance(name, "Present")}
        >
          Present
        </button>
        <button
          className="absent"
          onClick={() => markAttendance(name, "Absent")}
        >
          Absent
        </button>
      </td>
    </tr>
  );
};

export default StudentRow;

