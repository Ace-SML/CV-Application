import { useState } from "react";

export default function Education() {
  const [educations, setEducations] = useState([
    { school: "", study: "", date: "", isEditing: true }
  ]);

  function handleChange(index, e) {
    const newEdus = [...educations];
    newEdus[index][e.target.name] = e.target.value;
    setEducations(newEdus);
  }

  function handleSubmit(index) {
    const newEdus = [...educations];
    newEdus[index].isEditing = false;
    setEducations(newEdus);
  }

  function handleEdit(index) {
    const newEdus = [...educations];
    newEdus[index].isEditing = true;
    setEducations(newEdus);
  }

  function addEducation() {
    setEducations([
      ...educations,
      { school: "", study: "", date: "", isEditing: true }
    ]);
  }

  return (
    <div>
      <h2>Education</h2>
      {educations.map((edu, index) => (
        <div key={index} style={{ marginBottom: "20px" }}>
          {edu.isEditing ? (
            <>
              <input
                name="school"
                placeholder="School Name"
                value={edu.school}
                onChange={(e) => handleChange(index, e)}
              />
              <input
                name="study"
                placeholder="Title of Study"
                value={edu.study}
                onChange={(e) => handleChange(index, e)}
              />
              <input
                name="date"
                type="date"
                placeholder="Date of Study"
                value={edu.date}
                onChange={(e) => handleChange(index, e)}
              />
              <button onClick={() => handleSubmit(index)}>Submit</button>
            </>
          ) : (
            <>
              <p><strong>School:</strong> {edu.school}</p>
              <p><strong>Study:</strong> {edu.study}</p>
              <p><strong>Date:</strong> {edu.date}</p>
              <button onClick={() => handleEdit(index)}>Edit</button>
            </>
          )}
        </div>
      ))}

      <button onClick={addEducation} style={{ marginTop: "10px" }}>
        + Add Another Education
      </button>
    </div>
  );
}
