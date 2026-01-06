import { useState } from "react";

export default function Experience() {
  const [experiences, setExperiences] = useState([
    { company: "", position: "", responsibilities: "", from: "", to: "", isEditing: true }
  ]);

  function handleChange(index, e) {
    const newExp = [...experiences];
    newExp[index][e.target.name] = e.target.value;
    setExperiences(newExp);
  }

  function handleSubmit(index) {
    const newExp = [...experiences];
    newExp[index].isEditing = false;
    setExperiences(newExp);
  }

  function handleEdit(index) {
    const newExp = [...experiences];
    newExp[index].isEditing = true;
    setExperiences(newExp);
  }

  function addExperience() {
    setExperiences([
      ...experiences,
      { company: "", position: "", responsibilities: "", from: "", to: "", isEditing: true }
    ]);
  }

  return (
    <div>
      <h2>Practical Experience</h2>
      {experiences.map((exp, index) => (
        <div key={index} style={{ marginBottom: "20px" }}>
          {exp.isEditing ? (
            <>
              <input
                name="company"
                placeholder="Company Name"
                value={exp.company}
                onChange={(e) => handleChange(index, e)}
              />
              <input
                name="position"
                placeholder="Position Title"
                value={exp.position}
                onChange={(e) => handleChange(index, e)}
              />
              <textarea
                name="responsibilities"
                placeholder="Main Responsibilities"
                value={exp.responsibilities}
                onChange={(e) => handleChange(index, e)}
              />
              <input
                name="from"
                type="date"
                placeholder="From"
                value={exp.from}
                onChange={(e) => handleChange(index, e)}
              />
              <input
                name="to"
                type="date"
                placeholder="To"
                value={exp.to}
                onChange={(e) => handleChange(index, e)}
              />
              <button onClick={() => handleSubmit(index)}>Submit</button>
            </>
          ) : (
            <>
              <p><strong>Company:</strong> {exp.company}</p>
              <p><strong>Position:</strong> {exp.position}</p>
              <p><strong>Responsibilities:</strong> {exp.responsibilities}</p>
              <p><strong>Duration:</strong> {exp.from} – {exp.to}</p>
              <button onClick={() => handleEdit(index)}>Edit</button>
            </>
          )}
        </div>
      ))}

      <button onClick={addExperience} style={{ marginTop: "10px" }}>
        + Add Another Experience
      </button>
    </div>
  );
}
