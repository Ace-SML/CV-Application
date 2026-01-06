import { useState } from "react";

export default function Languages() {
  const [languages, setLanguages] = useState([
    { name: "", level: "", isEditing: true }
  ]);

  function handleChange(index, e) {
    const newLangs = [...languages];
    newLangs[index][e.target.name] = e.target.value;
    setLanguages(newLangs);
  }

  function handleSubmit(index) {
    const newLangs = [...languages];
    newLangs[index].isEditing = false;
    setLanguages(newLangs);
  }

  function handleEdit(index) {
    const newLangs = [...languages];
    newLangs[index].isEditing = true;
    setLanguages(newLangs);
  }

  function addLanguage() {
    setLanguages([...languages, { name: "", level: "", isEditing: true }]);
  }

  return (
    <div>
      <h2>Languages</h2>
      {languages.map((lang, index) => (
        <div key={index} style={{ marginBottom: "15px" }}>
          {lang.isEditing ? (
            <>
              <input
                name="name"
                placeholder="Language (e.g., English)"
                value={lang.name}
                onChange={(e) => handleChange(index, e)}
              />
              <input
                name="level"
                placeholder="Proficiency (e.g., Native, Fluent, Basic)"
                value={lang.level}
                onChange={(e) => handleChange(index, e)}
              />
              <button onClick={() => handleSubmit(index)}>Submit</button>
            </>
          ) : (
            <>
              <p>
                <strong>{lang.name}</strong> – {lang.level}
              </p>
              <button onClick={() => handleEdit(index)}>Edit</button>
            </>
          )}
        </div>
      ))}

      <button onClick={addLanguage} style={{ marginTop: "10px" }}>
        + Add Another Language
      </button>
    </div>
  );
}
