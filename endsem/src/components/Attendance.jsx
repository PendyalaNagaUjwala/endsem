import React, { useState } from "react";
import StudentRow from "./StudentRow";

const Attendance = () => {
  const students = [
    "Aarav Reddy",
    "Saanvi Sharma",
    "Ishaan Verma",
    "Diya Patel",
    "Rohan Kumar",
    "Ananya Gupta",
    "Aditya Mehta",
    "Meera Nair",
    "Karthik Iyer",
    "Priya Singh"
  ];

  const [attendance, setAttendance] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const markAttendance = (name, status) => {
    setAttendance({ ...attendance, [name]: status });
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const handleReset = () => {
    setAttendance({});
    setSubmitted(false);
  };

  return (
    <div className="container">
      <h2 className="title">Student Attendance System</h2>

      {!submitted ? (
        <>
          <table>
            <thead>
              <tr>
                <th>Student Name</th>
                <th>Mark Attendance</th>
              </tr>
            </thead>
            <tbody>
              {students.map((name, index) => (
                <StudentRow
                  key={index}
                  name={name}
                  markAttendance={markAttendance}
                />
              ))}
            </tbody>
          </table>

          <button className="submit-btn" onClick={handleSubmit}>
            Submit Attendance
          </button>
        </>
      ) : (
        <div className="result-box">
          <h3>Attendance Summary</h3>
          <ul>
            {Object.entries(attendance).map(([name, status], i) => (
              <li key={i} className={status.toLowerCase()}>
                {name} - {status}
              </li>
            ))}
          </ul>

          {/* RESET BUTTON ADDED HERE */}
          <button className="reset-btn" onClick={handleReset}>
            Reset Attendance
          </button>
        </div>
      )}
    </div>
  );
};

export default Attendance;

