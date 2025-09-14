import React, { useState } from "react";

type Subject = {
  id: number;
  name: string;
  grade: string;
};

const gradePointMap: Record<string, number> = {
  "A": 4.0,
  "B+": 3.5,
  "B": 3.0,
  "C+": 2.5,
  "C": 2.0,
  "D+": 1.5,
  "D": 1.0,
  "F": 0.0,
  "W": NaN, // ถอน ไม่เอามาคิด GPA
};

const GPAComponent: React.FC = () => {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [name, setName] = useState("");
  const [grade, setGrade] = useState("A");
  const [gpa, setGpa] = useState<number | null>(null);

  const addSubject = () => {
    if (!name.trim()) return;
    const newSubject: Subject = {
      id: Date.now(),
      name,
      grade,
    };
    setSubjects([...subjects, newSubject]);
    setName("");
    setGrade("A");
  };

  const removeSubject = (id: number) => {
    setSubjects(subjects.filter((s) => s.id !== id));
  };

  const calculateGPA = () => {
    const validSubjects = subjects.filter((s) => s.grade !== "W");
    if (validSubjects.length === 0) {
      setGpa(null);
      return;
    }
    const totalPoints = validSubjects.reduce(
      (acc, s) => acc + gradePointMap[s.grade],
      0
    );
    const result = totalPoints / validSubjects.length;
    setGpa(result);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "600px" }}>
      <h2> GPA </h2>

      <div>
        <input
          type="text"
          placeholder="ชื่อวิชา"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <select value={grade} onChange={(e) => setGrade(e.target.value)}>
          {Object.keys(gradePointMap).map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>

        <button onClick={addSubject}> เพิ่มรายวิชา</button>
      </div>

      {subjects.length > 0 && (
        <table border={1} cellPadding={5} style={{ marginTop: "20px" }}>
          <thead>
            <tr>
              <th>ชื่อวิชา</th>
              <th>เกรด</th>
              <th>จัดการ</th>
            </tr>
          </thead>
          <tbody>
            {subjects.map((s) => (
              <tr key={s.id}>
                <td style={{ color: s.grade === "F" ? "red" : "black" }}>
                  {s.name}
                </td>
                <td>{s.grade}</td>
                <td>
                  <button onClick={() => removeSubject(s.id)}>ลบ</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <button style={{ marginTop: "15px" }} onClick={calculateGPA}>
         คำนวณ GPA
      </button>

      {gpa !== null && <h3>ผลลัพธ์ GPA: {gpa.toFixed(2)}</h3>}
    </div>
  );
};

export default GPAComponent;