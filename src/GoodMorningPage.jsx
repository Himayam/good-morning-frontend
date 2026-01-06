// STEP 1: FRONTEND (React + CSS only)
// File: src/GoodMorningPage.jsx

import { useState } from "react";

export default function GoodMorningPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // TEMP: frontend-only (backend will be added later)
    console.log(formData);
    alert("Form submitted successfully!");

    setFormData({ name: "", phone: "", email: "" });
  };

  return (
    <div className="container">
      <div className="box">
        <h1>Good Morning ☀️</h1>
        <p>Welcome! Please enter your details</p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <button type="submit">Submit</button>
        </form>
      </div>

      <style>{`
        * {
          box-sizing: border-box;
          font-family: Arial, sans-serif;
        }

        .container {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(to right, #ffecd2, #fcb69f);
        }

        .box {
          background: #fff;
          width: 330px;
          padding: 25px;
          border-radius: 10px;
          box-shadow: 0 5px 15px rgba(0,0,0,0.2);
          text-align: center;
        }

        h1 {
          margin-bottom: 5px;
        }

        p {
          color: #555;
          margin-bottom: 20px;
        }

        input {
          width: 100%;
          padding: 10px;
          margin-bottom: 12px;
          border-radius: 5px;
          border: 1px solid #ccc;
        }

        button {
          width: 100%;
          padding: 10px;
          background: #ff9800;
          border: none;
          color: white;
          font-size: 16px;
          border-radius: 5px;
          cursor: pointer;
        }

        button:hover {
          background: #e68900;
        }
      `}</style>
    </div>
  );
}
