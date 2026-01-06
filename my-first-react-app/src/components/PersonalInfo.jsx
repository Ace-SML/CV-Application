import { useState } from "react";

export default function PersonalInfo() {
  const [info, setInfo] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  const [isEditing, setIsEditing] = useState(true);

  function handleChange(e) {
    setInfo({ ...info, [e.target.name]: e.target.value });
  }

  function handleSubmit() {
    setIsEditing(false);
  }

  function handleEdit() {
    setIsEditing(true);
  }

  return (
    <div>
      <h2>Personal Information</h2>

      {isEditing ? (
        <>
          <input
            name="name"
            placeholder="Full Name"
            value={info.name}
            onChange={handleChange}
          />

          <input
            name="email"
            placeholder="Email Address"
            value={info.email}
            onChange={handleChange}
          />

          <input
            name="phone"
            placeholder="Phone Number"
            value={info.phone}
            onChange={handleChange}
          />

          <input
            name="address"
            placeholder="Home Address"
            value={info.address}
            onChange={handleChange}
          />

          <button onClick={handleSubmit}>Submit</button>
        </>
      ) : (
        <>
          <p>
            <b>Name:</b> {info.name}
          </p>
          <p>
            <b>Email:</b> {info.email}
          </p>
          <p>
            <b>Phone:</b> {info.phone}
          </p>
          <p>
            <b>Address:</b> {info.address}
          </p>

          <button onClick={handleEdit}>Edit</button>
        </>
      )}
    </div>
  );
}
